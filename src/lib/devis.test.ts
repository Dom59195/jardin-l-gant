import { describe, expect, it } from "vitest";
import { devisSchema, assemblerMessageDevis, messageDevisSchema } from "./devis";

describe("Données des demandes de devis", () => {
  it("refuse aussi côté serveur un nom vide ou un faux téléphone long", () => {
    const base = { id: "11000000-0000-4000-8000-000000000001", nom: "Test", telephone: "0600000000", prestations: ["Tonte"] };
    expect(devisSchema.safeParse({ ...base, nom: " " }).success).toBe(false);
    expect(devisSchema.safeParse({ ...base, telephone: "aaaaaaaaaa" }).success).toBe(false);
  });
  it("partage la limite du message assemblé avec la commune", () => {
    const message = assemblerMessageDevis("Hérin", "x".repeat(900));
    expect(messageDevisSchema.safeParse(message).success).toBe(true);
    expect(devisSchema.safeParse({ id: "11000000-0000-4000-8000-000000000001", nom: "Test", telephone: "0600000000", prestations: ["Tonte"], message }).success).toBe(true);
    expect(messageDevisSchema.safeParse(assemblerMessageDevis("x".repeat(150), "x".repeat(900))).success).toBe(false);
  });
  it("conserve les prestations choisies et la suggestion confirmée", () => {
    const data = devisSchema.parse({ id: "11000000-0000-4000-8000-000000000001", nom: "Test", email: "test@example.com", telephone: "07 83 55 19 69", message: "Taille de ma haie", prestations: ["Taille de haies"], prestationConfirmee: "Taille de haies" });
    expect(data.prestations).toEqual(["Taille de haies"]);
    expect(data.prestationConfirmee).toBe("Taille de haies");
    expect(data.telephone).toBe("07 83 55 19 69");
  });

  it("refuse une demande sans numéro de téléphone", () => {
    expect(devisSchema.safeParse({ id: "11000000-0000-4000-8000-000000000001", nom: "Test", email: "test@example.com", telephone: "", message: "Mon jardin", prestations: [], prestationConfirmee: "" }).success).toBe(false);
  });

  it("refuse une demande sans adresse e-mail valide", () => {
    expect(devisSchema.safeParse({ id: "11000000-0000-4000-8000-000000000001", nom: "Test", email: "invalide", telephone: "07 83 55 19 69", message: "Mon jardin", prestations: [], prestationConfirmee: "" }).success).toBe(false);
  });

  it("accepte au maximum dix photos et refuse une onzième", () => {
    const base = { id: "11000000-0000-4000-8000-000000000001", nom: "Test", telephone: "0600000000", prestations: ["Tonte"] };
    const photo = { filename: "jardin.jpg", contentType: "image/jpeg" as const, size: 1000, contentBase64: "AAAA" };
    expect(devisSchema.safeParse({ ...base, photos: Array.from({ length: 10 }, () => photo) }).success).toBe(true);
    expect(devisSchema.safeParse({ ...base, photos: Array.from({ length: 11 }, () => photo) }).success).toBe(false);
  });
  it("accepte une adresse e-mail valide et un téléphone au format international", () => {
    const base = { id: "11000000-0000-4000-8000-000000000001", nom: "Test", prestations: ["Tonte"] };
    expect(devisSchema.safeParse({ ...base, email: "jean@exemple.fr", telephone: "+33 6 12 34 56 78" }).success).toBe(true);
    expect(devisSchema.safeParse({ ...base, email: "", telephone: "06.12.34.56.78" }).success).toBe(true);
    expect(devisSchema.safeParse({ ...base, email: "jean@exemple", telephone: "0612345678" }).success).toBe(false);
    expect(devisSchema.safeParse({ ...base, telephone: "06 12 34" + " ".repeat(8) }).success).toBe(false);
  });
});
