import { createFileRoute } from "@tanstack/react-router";
import {
  LocalPage,
  editorialLoader,
  EditorialError,
  EditorialNotFound,
} from "@/components/editorial-pages";
import { localHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/jardinier-herin")({
  staticData: { sitemap: true },
  head: () => localHead("herin"),
  loader: editorialLoader,
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <LocalPage slug="herin" />,
});
