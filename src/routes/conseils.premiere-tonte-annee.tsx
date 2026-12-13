import { createFileRoute } from "@tanstack/react-router";
import { LoadedAdvice, EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { conseilQuery, conseilsQuery, seoQuery } from "@/lib/editorial-query";
import { managedArticleHead } from "@/lib/conseil-head";
export const Route = createFileRoute("/conseils/premiere-tonte-annee")({
  staticData: { sitemap: true },
  loader: async ({ context }) => {
    const [article, seo] = await Promise.all([
      context.queryClient.ensureQueryData(conseilQuery("premiere-tonte-annee")),
      context.queryClient.ensureQueryData(seoQuery("/conseils/premiere-tonte-annee")),
      context.queryClient.ensureQueryData(conseilsQuery),
    ]);
    return { article, seo };
  },
  head: ({ loaderData }) =>
    managedArticleHead("premiere-tonte-annee", loaderData?.article, loaderData?.seo),
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <LoadedAdvice slug="premiere-tonte-annee" />,
});
