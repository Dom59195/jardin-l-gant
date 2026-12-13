import { createFileRoute, notFound } from "@tanstack/react-router";
import { LoadedAdvice, EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { conseilQuery, conseilsQuery, seoQuery } from "@/lib/editorial-query";
import { managedArticleHead } from "@/lib/conseil-head";
export const Route = createFileRoute("/conseils/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(params.slug)) throw notFound();
    const [article, seo] = await Promise.all([
      context.queryClient.ensureQueryData(conseilQuery(params.slug)),
      context.queryClient.ensureQueryData(seoQuery(`/conseils/${params.slug}`)),
      context.queryClient.ensureQueryData(conseilsQuery),
    ]);
    return { article, seo };
  },
  head: ({ params, loaderData }) =>
    managedArticleHead(params.slug, loaderData?.article, loaderData?.seo),
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: Conseil,
});
function Conseil() {
  const { slug } = Route.useParams();
  return <LoadedAdvice slug={slug} />;
}
