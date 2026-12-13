import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";
import { AdminConseils } from "./admin-conseils";
import { articleToInput } from "@/lib/editorial-admin";
const mocks = vi.hoisted(() => ({ list: vi.fn(), insert: vi.fn(), update: vi.fn(), eq: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      select: () => ({ order: () => ({ limit: mocks.list }) }),
      insert: mocks.insert,
      update: (payload: unknown) => {
        mocks.update(payload);
        return { eq: mocks.eq };
      },
    }),
  },
}));
vi.mock("./editorial-pages", () => ({ AdvicePage: () => null }));
const row = {
  slug: "premiere-tonte-annee",
  titre: "Tonte",
  description: "Les conseils pour reprendre la tonte dans le Nord.",
  contenu: {},
  statut: "publie" as const,
  published_at: null,
  updated_at: "2026-12-13T00:00:00Z",
};
function mount() {
  const client = new QueryClient();
  render(
    <QueryClientProvider client={client}>
      <AdminConseils />
    </QueryClientProvider>,
  );
  return client;
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.list.mockResolvedValue({ data: [row], error: null });
  mocks.eq.mockResolvedValue({ error: null });
  mocks.insert.mockResolvedValue({ error: null });
  vi.spyOn(window, "confirm").mockReturnValue(true);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
describe("Gestion des conseils", () => {
  it("sauvegarde un brouillon du conseil existant sans changer son adresse", async () => {
    const client = mount();
    fireEvent.click(await screen.findByRole("button", { name: /^Modifier$/ }));
    fireEvent.change(screen.getByLabelText("Visibilité"), { target: { value: "brouillon" } });
    fireEvent.change(screen.getByLabelText("Titre", { exact: true }), {
      target: { value: "Première tonte dans le Nord" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer le conseil" }));
    await waitFor(() => expect(mocks.eq).toHaveBeenCalledWith("slug", row.slug));
    expect(mocks.update).toHaveBeenCalledWith(
      expect.objectContaining({
        statut: "brouillon",
        titre: "Première tonte dans le Nord",
        slug: row.slug,
      }),
    );
    expect(window.confirm).not.toHaveBeenCalled();
    expect(mocks.insert).not.toHaveBeenCalled();
    client.clear();
  });
  it("ne rend pas visible un conseil lorsque la confirmation est refusée", async () => {
    vi.mocked(window.confirm).mockReturnValue(false);
    const client = mount();
    fireEvent.click(await screen.findByRole("button", { name: /^Modifier$/ }));
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer le conseil" }));
    expect(window.confirm).toHaveBeenCalled();
    expect(mocks.update).not.toHaveBeenCalled();
    client.clear();
  });
  it("sauvegarde les sous-titres H3 avec le contenu", async () => {
    const input = articleToInput(row);
    mocks.list.mockResolvedValue({ data: [{ ...row, contenu: input.contenu }], error: null });
    const client = mount();
    fireEvent.click(await screen.findByRole("button", { name: /^Modifier$/ }));
    fireEvent.change(screen.getByLabelText("Visibilité"), { target: { value: "brouillon" } });
    fireEvent.click(screen.getAllByRole("button", { name: "Ajouter un H3" })[0]!);
    fireEvent.change(screen.getByLabelText("Titre H3 1.1"), {
      target: { value: "Observer le terrain" },
    });
    fireEvent.change(screen.getByLabelText("Texte H3 1.1"), {
      target: { value: "Attendre que le sol soit suffisamment ressuyé." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer le conseil" }));
    await waitFor(() => expect(mocks.update).toHaveBeenCalled());
    expect(mocks.update.mock.calls[0]?.[0].contenu.sections[0].subsections[0].title).toBe(
      "Observer le terrain",
    );
    client.clear();
  });
});
