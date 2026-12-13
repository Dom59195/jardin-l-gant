import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";
import { AdminSeo } from "./admin-seo";
const mocks = vi.hoisted(() => ({ limit: vi.fn(), upsert: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ select: () => ({ limit: mocks.limit }), upsert: mocks.upsert }) },
}));
function mount() {
  const client = new QueryClient();
  render(
    <QueryClientProvider client={client}>
      <AdminSeo />
    </QueryClientProvider>,
  );
  return client;
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.limit.mockResolvedValue({ data: [], error: null });
  mocks.upsert.mockResolvedValue({ error: null });
  vi.spyOn(window, "confirm").mockReturnValue(true);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
describe("Réglages SEO protégés", () => {
  it("sauvegarde le titre et la description sur la page choisie", async () => {
    const client = mount();
    await waitFor(() => expect(screen.getByLabelText("Page à gérer")).not.toBeDisabled());
    fireEvent.change(screen.getByLabelText("Page à gérer"), { target: { value: "/projets" } });
    fireEvent.change(screen.getByLabelText("Titre SEO personnalisé"), {
      target: { value: "Réalisations dans le Valenciennois | Blondel Jardin" },
    });
    fireEvent.change(screen.getByLabelText("Description SEO personnalisée"), {
      target: { value: "Découvrez nos chantiers réels à Hérin et dans le Valenciennois." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les métadonnées" }));
    await waitFor(() =>
      expect(mocks.upsert).toHaveBeenCalledWith({
        path: "/projets",
        title: "Réalisations dans le Valenciennois | Blondel Jardin",
        description: "Découvrez nos chantiers réels à Hérin et dans le Valenciennois.",
        noindex: false,
      }),
    );
    client.clear();
  });
  it("demande confirmation avant de retirer une page des moteurs", async () => {
    vi.mocked(window.confirm).mockReturnValue(false);
    const client = mount();
    await waitFor(() => expect(screen.getByLabelText("Page à gérer")).not.toBeDisabled());
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les métadonnées" }));
    expect(window.confirm).toHaveBeenCalled();
    expect(mocks.upsert).not.toHaveBeenCalled();
    client.clear();
  });
});
