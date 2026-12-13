import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePage,
  editorialLoader,
  EditorialError,
  EditorialNotFound,
} from "@/components/editorial-pages";
import { serviceHead } from "@/lib/editorial-seo";

export const Route = createFileRoute("/prestations/plantation-amenagement")({
  staticData: { sitemap: true },
  head: () => serviceHead("plantation-amenagement"),
  loader: editorialLoader,
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <ServicePage slug="plantation-amenagement" />,
});
