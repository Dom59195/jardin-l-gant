import { createFileRoute } from "@tanstack/react-router";
import { AdvicePage } from "@/components/editorial-pages";
import { articleHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/conseils/quand-tailler-haie-laurier")({
  staticData: { sitemap: true },
  head: () => articleHead("quand-tailler-haie-laurier"),
  component: () => <AdvicePage slug="quand-tailler-haie-laurier" />,
});
