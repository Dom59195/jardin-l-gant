import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/prestations")({
  staticData: { sitemap: false },
  component: Outlet,
});
