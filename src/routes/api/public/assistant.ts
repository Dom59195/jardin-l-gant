import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/assistant")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleAssistant } = await import("@/lib/assistant.server");
        return handleAssistant(request);
      },
    },
  },
});
