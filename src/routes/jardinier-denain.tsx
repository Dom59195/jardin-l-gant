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
export const Route = createFileRoute("/jardinier-denain")({
  staticData: { sitemap: true },
  loader: async (args) => {
    const [, seo] = await Promise.all([
      editorialLoader(args),
      args.context.queryClient.ensureQueryData(seoQuery("/jardinier-denain")),
    ]);
    return { seo };
  },
  head: ({ loaderData }) => mergeSeoHead("/jardinier-denain", localHead("denain"), loaderData?.seo),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <LocalPage slug="denain" />,
});
