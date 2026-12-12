import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/conseils")({
  staticData: { sitemap: false },
  component: Outlet,
});
