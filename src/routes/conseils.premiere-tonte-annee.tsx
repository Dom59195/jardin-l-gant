import { createFileRoute } from "@tanstack/react-router";
import { AdvicePage } from "@/components/editorial-pages";
import { articleHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/conseils/premiere-tonte-annee")({
  staticData: { sitemap: true },
  head: () => articleHead("premiere-tonte-annee"),
  component: () => <AdvicePage slug="premiere-tonte-annee" />,
});
