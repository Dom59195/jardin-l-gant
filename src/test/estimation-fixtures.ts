import { estimationConfigSchema, estimationServices, type EstimationRequest } from "@/lib/estimation";

// Source-backed initial ranges; scenarios below are test cases, not real clients.
export const estimationFixture = estimationConfigSchema.parse({
  enabled: true, basis: "reperes-france", travelMin: 0, travelMax: 0, travelIncluded: false,
  rules: estimationServices.map((service) => ({
    service, unit: service === "Taille de haies" ? "ml" : service === "Entretien annuel" ? "heure" : service === "Plantation" ? "unite" : service === "Aménagement" ? "forfait" : "m2",
    min: service === "Tonte" ? 0.25 : service === "Taille de haies" ? 4 : service === "Débroussaillage" ? 0.35 : service === "Entretien annuel" ? 35 : service === "Plantation" ? 15 : 0,
    max: service === "Tonte" ? 0.5 : service === "Taille de haies" ? 9 : service === "Débroussaillage" ? 0.8 : service === "Entretien annuel" ? 55 : service === "Plantation" ? 60 : 0,
    minimumMin: 0, minimumMax: 0, minQuantity: service === "Taille de haies" ? 5 : service === "Tonte" || service === "Débroussaillage" ? 100 : 0,
    maxQuantity: service === "Taille de haies" ? 100 : service === "Tonte" || service === "Débroussaillage" ? 2000 : 0,
    maxHeight: service === "Taille de haies" ? 2 : 0,
    wasteIncluded: ["Tonte", "Taille de haies", "Débroussaillage"].includes(service), wasteMin: 0, wasteMax: 0,
    manual: ["Entretien annuel", "Plantation", "Aménagement"].includes(service), scope: "Repère français par intervention.", source: "",
  })),
});
export const tonteRequest: EstimationRequest = {
  nom: "Vérification simulateur", telephone: "0600000000", prestations: ["Tonte"],
  caracteristiques: { access: "simple", waste: "oui", frequency: "ponctuel", travaux: { Tonte: { quantity: 300, nature: "", state: "courant" } } },
};