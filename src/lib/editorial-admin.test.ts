import { describe, expect, it } from "vitest";
import {
  articleToInput,
  conseilSchema,
  hydrateArticle,
  mergeSeoHead,
  mediaAlt,
  isEditablePath,
} from "./editorial-admin";
import { editorialSitemapEntries } from "./sitemap";
import { managedArticleHead } from "./conseil-head";
const row = {
  slug: "premiere-tonte-annee",
  titre: "Ancien titre",
  description: "Ancienne description",
  contenu: {},
  statut: "publie" as const,
  published_at: null,
  updated_at: "2026-12-13T00:00:00Z",
};
describe("Gestion éditoriale et SEO", () => {
  it("conserve le conseil existant sans date historique inventée", () => {
    const a = hydrateArticle(row);
    expect(a.title).toBe("Quand effectuer la première tonte de l’année ?");
    expect(a.published_at).toBeNull();
    expect(a.updated_at).toBeNull();
  });
  it("sauvegarde les changements de texte et les sous-titres H3", () => {
    const input = articleToInput(row);
    input.titre = "Première tonte dans le Nord";
    input.contenu.sections[0]?.subsections?.push();
    input.contenu.sections = [
      {
        title: "Le bon moment",
        text: "Attendre une pousse réelle et un sol ressuyé.",
        subsections: [
          { title: "Observer le sol", text: "Le passage ne doit pas marquer le terrain." },
        ],
      },
    ];
    const parsed = conseilSchema.parse(input);
    expect(
      hydrateArticle({ ...row, titre: parsed.titre, contenu: parsed.contenu }).sections[0]
        ?.subsections?.[0]?.title,
    ).toBe("Observer le sol");
  });
  it("refuse une adresse externe et un conseil incomplet", () => {
    expect(
      conseilSchema.safeParse({ ...articleToInput(row), slug: "https://autre.fr" }).success,
    ).toBe(false);
    expect(conseilSchema.safeParse({ ...articleToInput(row), contenu: {} }).success).toBe(false);
  });
  it("ne publie aucun brouillon dans le sitemap et retire les pages noindex", () => {
    const entries = editorialSitemapEntries(
      ["/", "/conseils/premiere-tonte-annee", "/contact"],
      [row, { ...row, slug: "jardin-hiver", statut: "brouillon" }],
      ["/contact"],
    );
    expect(entries).toEqual([{ path: "/" }, { path: "/conseils/premiere-tonte-annee" }]);
  });
  it("retire une ancienne adresse de conseil supprimée du sitemap", () => {
    expect(editorialSitemapEntries(["/conseils/premiere-tonte-annee"], [], [])).toEqual([]);
  });
  it("utilise la date réelle du contenu enregistré pour lastmod", () => {
    expect(
      editorialSitemapEntries([], [{ ...row, contenu: articleToInput(row).contenu }], [])[0]
        ?.lastmod,
    ).toBe(row.updated_at);
  });
  it("applique le titre, la description et noindex sans doubler la canonique", () => {
    const head = mergeSeoHead(
      "/projets",
      {
        meta: [{ title: "Ancien" }, { name: "description", content: "Ancienne" }],
        links: [{ rel: "canonical", href: "/" }],
      },
      {
        path: "/projets",
        title: "Nouveau titre",
        description: "Nouvelle description",
        noindex: true,
      },
    );
    expect(head.meta).toContainEqual({ title: "Nouveau titre" });
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, follow" });
    expect(head.links).toEqual([{ rel: "canonical", href: "https://blondeljardin.com/projets" }]);
  });
  it("préserve les métadonnées de base quand aucun remplacement n’est enregistré", () => {
    const head = { meta: [{ title: "Original" }], links: [] };
    expect(mergeSeoHead("/", head, null)).toBe(head);
  });
  it("n’autorise pas la gestion SEO d’une page privée ou étrangère", () => {
    expect(isEditablePath("/admin", [])).toBe(false);
    expect(isEditablePath("/conseils/jardin-hiver", ["jardin-hiver"])).toBe(true);
  });
  it("conserve les ALT personnalisés et le contexte avant/après", () => {
    const p = {
      titre: "Taille de haie",
      lieu: "Hérin",
      media_details: {
        "photo.jpg": { alt: "Haie de laurier après la taille", etat: "apres" as const },
      },
    };
    expect(mediaAlt(p, "photo.jpg")).toBe("Haie de laurier après la taille");
    expect(
      mediaAlt({ ...p, media_details: { "photo.jpg": { alt: "", etat: "avant" } } }, "photo.jpg"),
    ).toContain("avant les travaux");
  });
  it("produit un Article sans date inventée et protège les conseils absents", () => {
    const head = managedArticleHead(row.slug, hydrateArticle(row));
    const a = JSON.parse(head.scripts[1]?.children ?? "{}");
    expect(a).not.toHaveProperty("datePublished");
    expect(managedArticleHead("absent").meta).toContainEqual({
      name: "robots",
      content: "noindex",
    });
  });
});
