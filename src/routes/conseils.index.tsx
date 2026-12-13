import { createFileRoute } from "@tanstack/react-router";
import { LoadedAdviceHub, EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { hubHead } from "@/lib/editorial-seo";
import { conseilsQuery, seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";
export const Route = createFileRoute("/conseils/")({
  staticData: { sitemap: true },
  loader: async ({ context }) => {
    const [, seo] = await Promise.all([
      context.queryClient.ensureQueryData(conseilsQuery),
      context.queryClient.ensureQueryData(seoQuery("/conseils")),
    ]);
    return { seo };
  },
  head: ({ loaderData }) => mergeSeoHead("/conseils", hubHead("conseils"), loaderData?.seo),
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: LoadedAdviceHub,
});
