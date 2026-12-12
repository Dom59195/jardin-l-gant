import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePage,
  editorialLoader,
  EditorialError,
  EditorialNotFound,
} from "@/components/editorial-pages";
import { serviceHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/prestations/tonte-pelouse")({
  staticData: { sitemap: true },
  head: () => serviceHead("tonte-pelouse"),
  loader: editorialLoader,
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <ServicePage slug="tonte-pelouse" />,
});
