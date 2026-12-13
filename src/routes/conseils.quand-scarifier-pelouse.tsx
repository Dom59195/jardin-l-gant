import { createFileRoute } from "@tanstack/react-router";
import { LoadedAdvice, EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { conseilQuery, conseilsQuery, seoQuery } from "@/lib/editorial-query";
import { managedArticleHead } from "@/lib/conseil-head";
export const Route = createFileRoute("/conseils/quand-scarifier-pelouse")({
  staticData: { sitemap: true },
  loader: async ({ context }) => {
    const [article, seo] = await Promise.all([
      context.queryClient.ensureQueryData(conseilQuery("quand-scarifier-pelouse")),
      context.queryClient.ensureQueryData(seoQuery("/conseils/quand-scarifier-pelouse")),
      context.queryClient.ensureQueryData(conseilsQuery),
    ]);
    return { article, seo };
  },
  head: ({ loaderData }) =>
    managedArticleHead("quand-scarifier-pelouse", loaderData?.article, loaderData?.seo),
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <LoadedAdvice slug="quand-scarifier-pelouse" />,
});
