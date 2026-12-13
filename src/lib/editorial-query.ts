import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { hydrateArticle, type ConseilRow, type SeoPage } from "./editorial-admin";
export async function publicEditorialRows(
  table: "conseils" | "seo_pages",
  params: Record<string, string>,
  signal?: AbortSignal,
) {
  const url = new URL(`/rest/v1/${table}`, import.meta.env["VITE_SUPABASE_URL"]);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const response = await fetch(url, {
    ...(signal ? { signal } : {}),
    headers: { apikey: import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] },
  });
  if (!response.ok) throw new Error("Le contenu ne peut pas être chargé pour le moment.");
  return (await response.json()) as unknown;
}
export const conseilRowSchema = z.object({
  slug: z.string(),
  titre: z.string(),
  description: z.string(),
  contenu: z.unknown(),
  statut: z.enum(["brouillon", "publie"]),
  published_at: z.string().nullable(),
  updated_at: z.string(),
});
export const conseilsQuery = queryOptions({
  queryKey: ["conseils-publics"],
  staleTime: 60000,
  retry: 1,
  queryFn: async ({ signal }) =>
    z
      .array(conseilRowSchema)
      .parse(
        await publicEditorialRows(
          "conseils",
          {
            select: "slug,titre,description,contenu,statut,published_at,updated_at",
            statut: "eq.publie",
            order: "slug.asc",
            limit: "100",
          },
          signal,
        ),
      )
      .map((r) => hydrateArticle(r as ConseilRow)),
});
export const conseilQuery = (slug: string) =>
  queryOptions({
    queryKey: ["conseil-public", slug],
    staleTime: 60000,
    retry: false,
    queryFn: async ({ signal }) => {
      const rows = z
        .array(conseilRowSchema)
        .parse(
          await publicEditorialRows(
            "conseils",
            {
              select: "slug,titre,description,contenu,statut,published_at,updated_at",
              slug: `eq.${slug}`,
              statut: "eq.publie",
              limit: "1",
            },
            signal,
          ),
        );
      const row = rows[0];
      if (!row) throw notFound();
      return hydrateArticle(row as ConseilRow);
    },
  });
export const seoQuery = (path: string) =>
  queryOptions({
    queryKey: ["seo-page", path],
    staleTime: 60000,
    retry: 1,
    queryFn: async ({ signal }) => {
      const rows = z
        .array(
          z.object({
            path: z.string(),
            title: z.string(),
            description: z.string(),
            noindex: z.boolean(),
            updated_at: z.string(),
          }),
        )
        .parse(
          await publicEditorialRows(
            "seo_pages",
            { select: "path,title,description,noindex,updated_at", path: `eq.${path}`, limit: "1" },
            signal,
          ),
        );
      return (rows[0] ?? null) as SeoPage | null;
    },
  });
