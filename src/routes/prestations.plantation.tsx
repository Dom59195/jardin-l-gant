import { createFileRoute, redirect } from "@tanstack/react-router";
import { serviceHead } from "@/lib/editorial-seo";
export const Route = createFileRoute("/prestations/plantation")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/prestations/plantation-amenagement", statusCode: 301 });
  },
  head: () => serviceHead("plantation-amenagement"),
});
