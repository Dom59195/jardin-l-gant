import { z } from "zod";
import {
  articles,
  images,
  serviceImages,
  services,
  localPages,
  type ArticleContent,
  type ArticleSlug,
} from "./editorial-content";
import { prestationIds } from "./prestations-projets";
import { SITE_ORIGIN } from "./seo";

const imageSchema = z.object({
  small: z.string().min(1),
  large: z.string().min(1),
  largeWidth: z.number().positive(),
  width: z.number().positive(),
  height: z.number().positive(),
  share: z.string(),
  alt: z.string().trim().min(3).max(300),
  caption: z.string(),
  credit: z
    .object({
      label: z.string(),
      url: z.string().url(),
      licenseLabel: z.string(),
      licenseUrl: z.string().url(),
    })
    .optional(),
});
export const articleContentSchema = z.object({
  intro: z.string().trim().min(20).max(3000),
  image: imageSchema,
  sections: z
    .array(
      z.object({
        title: z.string().trim().min(3).max(200),
        text: z.string().trim().min(10).max(10000),
        subsections: z
          .array(z.object({ title: z.string().min(3), text: z.string().min(10) }))
          .optional(),
      }),
    )
    .min(1)
    .max(30),
  checklist: z.array(z.string().min(1)).max(30),
  service: z.enum(prestationIds),
  sources: z
    .array(
      z.object({
        label: z.string().min(3),
        url: z
          .string()
          .url()
          .refine((u) => new URL(u).protocol === "https:", "Utilisez un lien HTTPS"),
      }),
    )
    .min(1)
    .max(20),
});
export const conseilSchema = z.object({
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Adresse : lettres minuscules, chiffres et tirets uniquement",
    )
    .max(100),
  titre: z.string().trim().min(3).max(160),
  description: z.string().trim().min(20).max(350),
  contenu: articleContentSchema,
  statut: z.enum(["brouillon", "publie"]),
});
export type ConseilInput = z.infer<typeof conseilSchema>;
export type ConseilRow = {
  slug: string;
  titre: string;
  description: string;
  contenu: unknown;
  statut: "brouillon" | "publie";
  published_at: string | null;
  updated_at: string;
};
export type ManagedArticle = z.infer<typeof articleContentSchema> & {
  slug: string;
  title: string;
  description: string;
  published_at: string | null;
  updated_at: string | null;
};
export function hydrateArticle(row: ConseilRow): ManagedArticle {
  const base = articles[row.slug as ArticleSlug];
  const raw = row.contenu && typeof row.contenu === "object" ? row.contenu : {};
  const service = (raw as { service?: string }).service;
  const illustration =
    service === "taille-haies"
      ? serviceImages.haies
      : service === "debroussaillage"
        ? serviceImages.debroussaillage
        : service === "entretien-jardin"
          ? serviceImages.entretien
          : images.conseilTonte;
  const content = articleContentSchema.safeParse({
    ...raw,
    image: (raw as { image?: unknown }).image ?? illustration,
  });
  if (content.success)
    return {
      ...content.data,
      slug: row.slug,
      title: row.titre,
      description: row.description,
      published_at: row.published_at,
      updated_at: row.updated_at,
    };
  if (
    base &&
    row.contenu &&
    typeof row.contenu === "object" &&
    Object.keys(row.contenu).length === 0
  )
    return { ...base, published_at: null, updated_at: null };
  throw new Error("Le contenu de ce conseil est incomplet.");
}
export function articleToInput(row: ConseilRow): ConseilInput {
  const a = hydrateArticle(row);
  return {
    slug: a.slug,
    titre: a.title,
    description: a.description,
    statut: row.statut,
    contenu: {
      intro: a.intro,
      image: a.image,
      sections: a.sections,
      checklist: a.checklist,
      service: a.service,
      sources: a.sources,
    },
  };
}
export function blankConseil(): ConseilInput {
  return {
    slug: "",
    titre: "",
    description: "",
    statut: "brouillon",
    contenu: {
      intro: "",
      image: images.conseilTonte,
      sections: [{ title: "", text: "" }],
      checklist: [],
      service: "entretien-jardin",
      sources: [],
    },
  };
}
export const seoPageSchema = z.object({
  path: z
    .string()
    .refine((p) => p === "/" || /^\/[a-z0-9/-]+$/.test(p), "Adresse de page invalide"),
  title: z.string().trim().max(160),
  description: z.string().trim().max(350),
  noindex: z.boolean(),
});
export type SeoPage = z.infer<typeof seoPageSchema> & { updated_at?: string };
export const publicPagePaths = [
  "/",
  "/projets",
  "/contact",
  "/prestations",
  ...Object.keys(services).map((s) => `/prestations/${s}`),
  ...Object.keys(localPages).map((s) => `/jardinier-${s}`),
  "/conseils",
];
export function isEditablePath(path: string, slugs: string[]) {
  return publicPagePaths.includes(path) || slugs.some((s) => path === `/conseils/${s}`);
}
export function mergeSeoHead<T extends { meta?: unknown[]; links?: unknown[] }>(
  path: string,
  head: T,
  seo?: SeoPage | null,
): T {
  if (!seo) return head;
  const replace = (head.meta ?? []).filter((m) => {
    const x = m as { title?: string; name?: string; property?: string };
    return (
      !(seo.title && (x.title !== undefined || x.property === "og:title")) &&
      !(seo.description && (x.name === "description" || x.property === "og:description")) &&
      x.name !== "robots"
    );
  });
  return {
    ...head,
    meta: [
      ...replace,
      ...(seo.title ? [{ title: seo.title }, { property: "og:title", content: seo.title }] : []),
      ...(seo.description
        ? [
            { name: "description", content: seo.description },
            { property: "og:description", content: seo.description },
          ]
        : []),
      { name: "robots", content: seo.noindex ? "noindex, follow" : "index, follow" },
    ],
    links: [
      ...(head.links ?? []).filter((l) => (l as { rel?: string }).rel !== "canonical"),
      { rel: "canonical", href: `${SITE_ORIGIN}${path}` },
    ],
  };
}
export const mediaDetailsSchema = z.record(
  z.object({
    alt: z.string().trim().max(300),
    etat: z.enum(["", "avant", "apres"]),
    renditions: z
      .object({
        small: z.string(),
        large: z.string(),
        smallWidth: z.number(),
        largeWidth: z.number(),
        width: z.number(),
        height: z.number(),
      })
      .optional(),
  }),
);
export type MediaDetails = z.infer<typeof mediaDetailsSchema>;
export function mediaAlt(
  projet: { titre: string; lieu: string; media_details?: MediaDetails },
  url: string,
  index = 0,
) {
  const detail = projet.media_details?.[url];
  return (
    detail?.alt ||
    `${projet.titre} — ${detail?.etat === "avant" ? "avant les travaux" : detail?.etat === "apres" ? "après les travaux" : `photo ${index + 1}`} à ${projet.lieu}`
  );
}
