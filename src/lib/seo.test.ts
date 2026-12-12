import { describe, expect, it } from "vitest";
import { breadcrumbSchema, businessSchema, servicesSchema } from "./seo";

describe("Données structurées publiques", () => {
  it("utilise uniquement les coordonnées et horaires confirmés de Blondel Jardin", () => {
    expect(businessSchema.address).toEqual({
      "@type": "PostalAddress", streetAddress: "38 rue Auguste Caron", postalCode: "59195",
      addressLocality: "Hérin", addressCountry: "FR",
    });
    expect(businessSchema.telephone).toBe("+33783551969");
    expect(businessSchema.openingHoursSpecification.map(({ opens, closes }) => [opens, closes])).toEqual([
      ["08:30", "12:00"], ["13:00", "16:30"],
    ]);
    expect(businessSchema).not.toHaveProperty("aggregateRating");
    expect(businessSchema).not.toHaveProperty("review");
  });

  it("relie les prestations au même établissement, sans prix inventé", () => {
    expect(servicesSchema["@graph"]).toHaveLength(3);
    for (const service of servicesSchema["@graph"]) {
      expect(service.provider["@id"]).toBe("https://blondeljardin.com/#business");
      expect(service).not.toHaveProperty("offers");
    }
  });

  it.each(["/contact", "/projets"] as const)("donne au fil d’Ariane %s sa propre URL publique", (path) => {
    const items = breadcrumbSchema(path, "Page").itemListElement;
    expect(items.map((item) => item.item)).toEqual(["https://blondeljardin.com/", `https://blondeljardin.com${path}`]);
    expect(items.map((item) => item.position)).toEqual([1, 2]);
  });
});