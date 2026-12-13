import { publicEditorialRows, conseilRowSchema } from "@/lib/editorial-query";
import { z } from "zod";
import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML, editorialSitemapEntries } from "@/lib/sitemap";

const BASE_URL = "https://blondeljardin.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const [advice, seo] = await Promise.all([
          publicEditorialRows("conseils", {
            select: "slug,titre,description,contenu,statut,published_at,updated_at",
            statut: "eq.publie",
            limit: "1000",
          }),
          publicEditorialRows("seo_pages", { select: "path", noindex: "eq.true", limit: "1000" }),
        ]);
        const entries = editorialSitemapEntries(
          sitemapStaticPaths(router),
          z.array(conseilRowSchema).parse(advice),
          z
            .array(z.object({ path: z.string() }))
            .parse(seo)
            .map((r) => r.path),
        );
        if (entries.length === 0) {
          return new Response("Aucune page publique dans le sitemap", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=60" },
        });
      },
    },
  },
});
