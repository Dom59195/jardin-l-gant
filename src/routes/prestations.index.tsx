import { seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";
import { createFileRoute } from "@tanstack/react-router";
import { EditorialHub, EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { hubHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/prestations/")({
  staticData: { sitemap: true },
  loader: async ({ context }) => ({
    seo: await context.queryClient.ensureQueryData(seoQuery("/prestations")),
  }),
  head: ({ loaderData }) => mergeSeoHead("/prestations", hubHead("prestations"), loaderData?.seo),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <EditorialHub kind="prestations" />,
});
