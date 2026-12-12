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
  head: () => localHead("denain"),
  loader: editorialLoader,
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <LocalPage slug="denain" />,
});
