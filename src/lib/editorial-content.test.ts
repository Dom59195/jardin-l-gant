import { describe, expect, it } from "vitest";
import { localPages, matchesCommune, matchesService } from "./editorial-content";
import { articleHead, serviceHead } from "./editorial-seo";

describe("Pages commerciales et réalisations réelles", () => {
  it("ne prépare que les trois premières communes autorisées", () => {
    expect(Object.keys(localPages)).toEqual(["valenciennes", "herin", "denain"]);
  });
  it("ne présente à Hérin que les projets de Hérin, malgré accents et code postal", () => {
    expect(matchesCommune({ lieu: "Hérin (59)" }, "herin")).toBe(true);
    expect(matchesCommune({ lieu: "Herin (59195)" }, "herin")).toBe(true);
    expect(matchesCommune({ lieu: "Valenciennes (59300)" }, "herin")).toBe(false);
    expect(matchesCommune({ lieu: "Hérin et alentours" }, "herin")).toBe(false);
  });
  it("sélectionne le débroussaillage sans confondre les tontes", () => {
    expect(
      matchesService(
        { titre: "Débroussaillage ROBOT", type: "Débroussaillage" },
        "debroussaillage",
      ),
    ).toBe(true);
    expect(matchesService({ titre: "Tonte pelouse", type: "Tonte" }, "debroussaillage")).toBe(
      false,
    );
  });
  it("ne crée pas un nouvel établissement sur les pages de prestations", () => {
    const schemas = serviceHead("tonte-pelouse").scripts.map(
      (script) => JSON.parse(script.children) as Record<string, unknown>,
    );
    expect(schemas.some((schema) => schema["@type"] === "LocalBusiness")).toBe(false);
    const service = schemas.find((schema) => schema["@type"] === "Service");
    expect(service?.["provider"]).toEqual({ "@id": "https://blondeljardin.com/#business" });
  });
  it("publie un article sans date inventée et avec l’entreprise comme auteur", () => {
    const schemas = articleHead("quand-scarifier-pelouse").scripts.map(
      (script) => JSON.parse(script.children) as Record<string, unknown>,
    );
    const article = schemas.find((schema) => schema["@type"] === "Article");
    expect(article?.["author"]).toEqual({
      "@type": "Organization",
      "@id": "https://blondeljardin.com/#business",
      name: "Blondel Jardin",
    });
    expect(article).not.toHaveProperty("datePublished");
    expect(article).not.toHaveProperty("dateModified");
  });
});
