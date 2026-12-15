import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "./sitemap";

describe("Public sitemap", () => {
  it("includes public service, local and advice pages but never administration or technical routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual([
      "/",
      "/a-propos",
      "/conseils",
      "/conseils/premiere-tonte-annee",
      "/conseils/quand-scarifier-pelouse",
      "/conseils/quand-tailler-haie-laurier",
      "/contact",
      "/credit-impot",
      "/jardinier-denain",
      "/jardinier-herin",
      "/jardinier-valenciennes",
      "/mentions-legales",
      "/prestations",
      "/prestations/debroussaillage",
      "/prestations/entretien-jardin",
      "/prestations/plantation-amenagement",
      "/prestations/taille-haies",
      "/prestations/tonte-pelouse",
      "/projets",
    ]);
  });

  it("uses the public domain without fabricated modification dates", () => {
    const xml = sitemapXML("https://blondeljardin.com", [
      { path: "/" },
      { path: "/contact" },
      { path: "/projets" },
    ]);
    expect(xml).toContain("<loc>https://blondeljardin.com/projets</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("rejects external destinations", () => {
    expect(() => sitemapXML("https://blondeljardin.com", [{ path: "//other.example" }])).toThrow(
      "Invalid sitemap path",
    );
  });
});
