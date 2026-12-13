import { seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";
import { createFileRoute } from "@tanstack/react-router";
import {
  LocalPage,
  editorialLoader,
  EditorialError,
  EditorialNotFound,
} from "@/components/editorial-pages";
import { localHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/jardinier-valenciennes")({
  staticData: { sitemap: true },
  loader: async (args) => {
    const [, seo] = await Promise.all([
      editorialLoader(args),
      args.context.queryClient.ensureQueryData(seoQuery("/jardinier-valenciennes")),
    ]);
    return { seo };
  },
  head: ({ loaderData }) =>
    mergeSeoHead("/jardinier-valenciennes", localHead("valenciennes"), loaderData?.seo),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <LocalPage slug="valenciennes" />,
});
