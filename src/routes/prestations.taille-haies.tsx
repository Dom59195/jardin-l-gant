import { seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";
import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePage,
  editorialLoader,
  EditorialError,
  EditorialNotFound,
} from "@/components/editorial-pages";
import { serviceHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/prestations/taille-haies")({
  staticData: { sitemap: true },
  loader: async (args) => {
    const [, seo] = await Promise.all([
      editorialLoader(args),
      args.context.queryClient.ensureQueryData(seoQuery("/prestations/taille-haies")),
    ]);
    return { seo };
  },
  head: ({ loaderData }) =>
    mergeSeoHead("/prestations/taille-haies", serviceHead("taille-haies"), loaderData?.seo),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <ServicePage slug="taille-haies" />,
});
