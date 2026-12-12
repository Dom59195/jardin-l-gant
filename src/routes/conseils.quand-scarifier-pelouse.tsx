import { createFileRoute } from "@tanstack/react-router";
import { AdvicePage } from "@/components/editorial-pages";
import { articleHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/conseils/quand-scarifier-pelouse")({
  staticData: { sitemap: true },
  head: () => articleHead("quand-scarifier-pelouse"),
  component: () => <AdvicePage slug="quand-scarifier-pelouse" />,
});
