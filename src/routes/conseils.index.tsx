import { createFileRoute } from "@tanstack/react-router";
import { EditorialHub } from "@/components/editorial-pages";
import { hubHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/conseils/")({
  staticData: { sitemap: true },
  head: () => hubHead("conseils"),
  component: () => <EditorialHub kind="conseils" />,
});
