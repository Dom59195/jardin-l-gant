import { createFileRoute } from "@tanstack/react-router";
import { EditorialHub } from "@/components/editorial-pages";
import { hubHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/prestations/")({
  staticData: { sitemap: true },
  head: () => hubHead("prestations"),
  component: () => <EditorialHub kind="prestations" />,
});
