import { describe, expect, it } from "vitest";
import { articles, images, localPages, matchesCommune, matchesService } from "./editorial-content";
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
  it("illustre chaque conseil avec son vrai sujet et une licence vérifiable", () => {
    expect(articles["quand-tailler-haie-laurier"].image).toBe(images.laurierCerise);
    expect(articles["quand-tailler-haie-laurier"].image.alt).toContain("Prunus laurocerasus");
    expect(articles["quand-scarifier-pelouse"].image).toBe(images.scarification);
    expect(articles["quand-scarifier-pelouse"].image.alt).toContain("Scarificateur");
    expect(articles["premiere-tonte-annee"].image).toBe(images.conseilTonte);
    expect(articles["premiere-tonte-annee"].image).not.toBe(images.tonte);
    for (const article of Object.values(articles)) {
      expect(article.image.credit?.url).toMatch(/^https:\/\//);
      expect(article.image.credit?.licenseUrl).toMatch(/^https:\/\//);
    }
  });
  it("ne cite que des sources rédigées en français sur des sites français", () => {
    const editeursFrancais = new Set([
      "www.lpo.fr",
      "www.rustica.fr",
      "www.gerbeaud.com",
      "www.jardinsdefrance.org",
    ]);
    for (const article of Object.values(articles)) {
      expect(article.sources.length).toBeGreaterThan(0);
      for (const source of article.sources) {
        expect(editeursFrancais.has(new URL(source.url).hostname)).toBe(true);
        expect(source.label).not.toContain("RHS");
      }
    }
  });
});
