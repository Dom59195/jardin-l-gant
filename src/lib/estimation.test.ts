import { describe, expect, it } from "vitest";
import { calculerEstimation, estimationConfigSchema, estimationRequestSchema, chantierSchema } from "./estimation";
import { estimationFixture, tonteRequest } from "@/test/estimation-fixtures";
const calculate = (input = tonteRequest, config = estimationFixture) => calculerEstimation(input, config, "2026-12-13T00:00:00Z");

describe("Estimation indicative sourcée", () => {
  it("un changement d’unité ne réinterprète pas une quantité déjà saisie", () => {
    const input = { ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, travaux: { Tonte: { quantity: 300, unit: "ml" as const, state: "courant" as const, nature: "" } } } };
    expect(calculate(input).status).toBe("manual");
  });
  it("tonte : 300 m² à 0,25–0,50 € = 75–150 €", () => {
    expect(calculate()).toMatchObject({ status: "estimated", min: 75, max: 150 });
  });
  it("haies : 20 mètres à 4–9 € = 80–180 €", () => {
    const input = { ...tonteRequest, prestations: ["Taille de haies" as const], caracteristiques: { ...tonteRequest.caracteristiques, travaux: { "Taille de haies": { quantity: 20, height: 1.5, nature: "", state: "" as const } } } };
    expect(calculate(input)).toMatchObject({ status: "estimated", min: 80, max: 180 });
  });
  it("haie de grande longueur : aucune limite de longueur ne bloque le calcul", () => {
    const input = { ...tonteRequest, prestations: ["Taille de haies" as const], caracteristiques: { ...tonteRequest.caracteristiques, travaux: { "Taille de haies": { quantity: 250, height: 1.5, nature: "", state: "" as const } } } };
    expect(calculate(input)).toMatchObject({ status: "estimated", min: 1000, max: 2250 });
  });
  it("entretien annuel, plantation et aménagement restent en étude personnalisée", () => {
    for (const service of ["Entretien annuel", "Plantation", "Aménagement", "Autre"] as const) {
      expect(calculate({ ...tonteRequest, prestations: [service] }).status).toBe("manual");
    }
  });
  it("plusieurs prestations : somme distincte, déplacement une seule fois", () => {
    const input = { ...tonteRequest, prestations: ["Tonte" as const, "Taille de haies" as const], caracteristiques: { ...tonteRequest.caracteristiques, travaux: { ...tonteRequest.caracteristiques.travaux, "Taille de haies": { quantity: 20, height: 1.5, nature: "", state: "" as const } } } };
    expect(calculate(input, { ...estimationFixture, travelMin: 10, travelMax: 20 })).toMatchObject({ min: 165, max: 350 });
  });
  it("débroussaillage : 500 m² à 0,35–0,80 € = 175–400 €", () => {
    const input = { ...tonteRequest, prestations: ["Débroussaillage" as const], caracteristiques: { ...tonteRequest.caracteristiques, travaux: { "Débroussaillage": { quantity: 500, nature: "", state: "courant" as const } } } };
    expect(calculate(input)).toMatchObject({ min: 175, max: 400 });
  });
  it("surface importante : aucun plafond de quantité ne bloque le calcul", () => {
    const input = { ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, travaux: { Tonte: { quantity: 100000, state: "courant" as const, nature: "" } } } };
    expect(calculate(input)).toMatchObject({ status: "estimated", min: 25000, max: 50000 });
  });
  it("informations manquantes : étude personnalisée", () => {
    expect(calculate({ ...tonteRequest, caracteristiques: chantierSchema.parse({}) })).toMatchObject({ status: "manual", min: null, max: null });
  });
  it("aménagement : aucun forfait inventé", () => {
    expect(calculate({ ...tonteRequest, prestations: ["Aménagement"] })).toMatchObject({ status: "manual", min: null });
  });
  it("les prestations hors périmètre restent manuelles même si une règle tarifaire est activée", () => {
    const config = { ...estimationFixture, rules: estimationFixture.rules.map((r) => r.service === "Plantation" ? { ...r, manual: false } : r) };
    const result = calculate({ ...tonteRequest, prestations: ["Plantation"] }, config);
    expect(result.status).toBe("manual");
    expect(result.lines[0]).toMatchObject({ label: "Plantation", min: null, max: null });
  });
  it("tonte + autre prestation : chiffre la tonte et laisse l’autre en étude", () => {
    const result = calculate({ ...tonteRequest, prestations: ["Tonte", "Autre"] });
    expect(result).toMatchObject({ status: "estimated", min: 75, max: 150 });
    expect(result.lines).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: "Tonte", min: 75, max: 150 }),
      expect.objectContaining({ label: "Autre", min: null, max: null }),
    ]));
  });
  it("coordonnées incomplètes : demande d’estimation refusée", () => {
    expect(estimationRequestSchema.safeParse({ ...tonteRequest, nom: "" }).success).toBe(false);
    expect(estimationRequestSchema.safeParse({ ...tonteRequest, telephone: "123" }).success).toBe(false);
  });
  it("accès difficile ou végétation dense : étude, sans multiplicateur inventé", () => {
    expect(calculate({ ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, access: "difficile" } }).status).toBe("manual");
    expect(calculate({ ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, travaux: { Tonte: { quantity: 300, state: "dense", nature: "" } } } }).status).toBe("manual");
  });
  it("haies de grande hauteur : aucune limite de hauteur ne bloque le calcul", () => {
    const input = { ...tonteRequest, prestations: ["Taille de haies" as const], caracteristiques: { ...tonteRequest.caracteristiques, travaux: { "Taille de haies": { quantity: 20, height: 8, nature: "", state: "" as const } } } };
    expect(calculate(input)).toMatchObject({ status: "estimated", min: 80, max: 180 });
  });
  it("petite surface positive : aucun seuil minimal ne bloque le calcul", () => {
    expect(calculate({ ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, travaux: { Tonte: { quantity: 1, state: "courant", nature: "" } } } })).toMatchObject({ status: "estimated", min: 0.25, max: 0.5 });
  });
  it("règles modifiées : minimum et supplément configurés, pas de crédit d’impôt automatique", () => {
    const config = { ...estimationFixture, rules: estimationFixture.rules.map((r) => r.service === "Tonte" ? { ...r, minimumMin: 90, minimumMax: 180, wasteIncluded: false, wasteMin: 10, wasteMax: 20 } : r) };
    expect(calculate(tonteRequest, config)).toMatchObject({ min: 100, max: 200 });
  });
  it("pas de coût d’évacuation configuré : étude si évacuation demandée", () => {
    const config = { ...estimationFixture, rules: estimationFixture.rules.map((r) => ({ ...r, wasteIncluded: false })) };
    expect(calculate(tonteRequest, config).status).toBe("manual");
  });
  it("arrondit au centime les surfaces décimales", () => {
    const input = { ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, travaux: { Tonte: { quantity: 333.33, state: "courant" as const, nature: "" } } } };
    expect(calculate(input)).toMatchObject({ min: 83.33, max: 166.67 });
  });
  it("désactivation et valeurs invalides ne déclenchent aucun calcul", () => {
    expect(calculate(tonteRequest, { ...estimationFixture, enabled: false }).status).toBe("manual");
    for (const quantity of [-1, Infinity, NaN]) {
      expect(estimationRequestSchema.safeParse({ ...tonteRequest, caracteristiques: { ...tonteRequest.caracteristiques, travaux: { Tonte: { quantity } } } }).success).toBe(false);
    }
  });
  it("refuse les paramètres contradictoires et les règles dupliquées", () => {
    expect(estimationConfigSchema.safeParse({ ...estimationFixture, travelMin: 30, travelMax: 10 }).success).toBe(false);
    const first = estimationFixture.rules[0]!;
    expect(estimationConfigSchema.safeParse({ ...estimationFixture, rules: estimationFixture.rules.map(() => first) }).success).toBe(false);
    expect(estimationConfigSchema.safeParse({ ...estimationFixture, rules: estimationFixture.rules.map((r) => ({ ...r, min: 100, max: 1 })) }).success).toBe(false);
  });
  it("ignore un prix falsifié envoyé par le navigateur", () => {
    const parsed = estimationRequestSchema.parse({ ...tonteRequest, estimation: { min: 1, max: 1 } });
    expect(calculate(parsed)).toMatchObject({ min: 75, max: 150 });
  });
});