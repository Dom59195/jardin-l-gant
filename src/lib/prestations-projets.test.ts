import { describe, expect, it } from "vitest";
import {
  correspondPrestation,
  filtrerParPrestation,
  prestationsDuProjet,
  prestationsSelectionSchema,
} from "./prestations-projets";

const jardin = {
  id: "jardin-herin",
  titre: "Entretien complet d’un jardin",
  type: "Entretien",
  prestations: ["tonte-pelouse", "taille-haies", "entretien-jardin"],
};

describe("Associations des réalisations aux prestations", () => {
  it("affiche le même chantier de Hérin dans les trois prestations sélectionnées, une seule fois par liste", () => {
    for (const service of ["tonte-pelouse", "taille-haies", "entretien-jardin"] as const) {
      expect(filtrerParPrestation([jardin], service).map((p) => p.id)).toEqual(["jardin-herin"]);
    }
    expect(filtrerParPrestation([jardin], "debroussaillage")).toEqual([]);
    expect(filtrerParPrestation([jardin], "plantation-amenagement")).toEqual([]);
  });
  it("répercute les associations modifiées sans déduire d’autres prestations du titre", () => {
    const modifie = { ...jardin, prestations: ["tonte-pelouse"] };
    expect(correspondPrestation(modifie, "taille-haies")).toBe(false);
    expect(correspondPrestation(modifie, "entretien-jardin")).toBe(false);
    expect(correspondPrestation(modifie, "tonte-pelouse")).toBe(true);
  });
  it("conserve les catégories déjà enregistrées et les anciennes adresses de filtre", () => {
    const ancien = { titre: "Taille esthétique", type: "Taille de haie", prestations: null };
    expect(prestationsDuProjet(ancien)).toEqual(["taille-haies"]);
    for (const categorie of ["Taille de haie", "taille-haies-arbustes", "taille-haies"]) {
      expect(filtrerParPrestation([ancien], categorie)).toEqual([ancien]);
    }
    expect(prestationsDuProjet({ titre: "Aménagement jardin", type: "Aménagement" })).toEqual([
      "plantation-amenagement",
    ]);
    expect(
      prestationsDuProjet({ titre: "Débroussaillage ROBOT", type: "Débroussaillage" }),
    ).toEqual(["debroussaillage"]);
  });
  it("valide une ou plusieurs prestations connues sans doublons", () => {
    expect(prestationsSelectionSchema.safeParse(jardin.prestations).success).toBe(true);
    expect(prestationsSelectionSchema.safeParse([]).success).toBe(false);
    expect(prestationsSelectionSchema.safeParse(["taille-haies", "taille-haies"]).success).toBe(
      false,
    );
    expect(prestationsSelectionSchema.safeParse(["inconnue"]).success).toBe(false);
  });
  it("ne transforme pas une association explicite en nouvelle déduction automatique", () => {
    expect(prestationsDuProjet({ ...jardin, prestations: [] })).toEqual([]);
    expect(
      prestationsDuProjet({ ...jardin, prestations: ["taille-haies", "taille-haies", "inconnue"] }),
    ).toEqual(["taille-haies"]);
  });
});
