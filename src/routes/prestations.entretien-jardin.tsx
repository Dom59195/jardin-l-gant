import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePage,
  editorialLoader,
  EditorialError,
  EditorialNotFound,
} from "@/components/editorial-pages";
import { serviceHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/prestations/entretien-jardin")({
  staticData: { sitemap: true },
  head: () => serviceHead("entretien-jardin"),
  loader: editorialLoader,
  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: () => <ServicePage slug="entretien-jardin" />,
});
