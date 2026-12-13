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
export const Route = createFileRoute("/prestations/entretien-jardin")({
  staticData: { sitemap: true },
  loader: async (args) => {
    const [, seo] = await Promise.all([
      editorialLoader(args),
      args.context.queryClient.ensureQueryData(seoQuery("/prestations/entretien-jardin")),
    ]);
    return { seo };
  },
  head: ({ loaderData }) =>
    mergeSeoHead("/prestations/entretien-jardin", serviceHead("entretien-jardin"), loaderData?.seo),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <ServicePage slug="entretien-jardin" />,
});
