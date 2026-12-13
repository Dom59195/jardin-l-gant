import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Route } from "./admin";

const mocks = vi.hoisted(() => ({
  insert: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
  order: vi.fn(),
  eq: vi.fn(),
}));
vi.mock("@/lib/projet-description.functions", () => ({ genererDescriptionProjet: vi.fn() }));
vi.mock("@/components/admin-devis", () => ({ AdminDevis: () => null }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: () => Promise.resolve({ data: { session: {} } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }),
    },
    from: () => ({
      select: () => ({ order: mocks.order }),
      insert: mocks.insert,
      update: (payload: unknown) => {
        mocks.update(payload);
        return { eq: mocks.eq };
      },
      delete: () => ({ eq: mocks.remove }),
    }),
    storage: {
      from: () => ({
        upload: () => Promise.resolve({ data: { path: "photo.webp" }, error: null }),
        getPublicUrl: () => ({ data: { publicUrl: "/photo.webp" } }),
      }),
    },
  },
}));

const chantier = {
  id: "jardin-herin",
  titre: "Entretien complet d’un jardin à Hérin",
  lieu: "Hérin (59)",
  type: "Entretien",
  prestations: ["taille-haies", "entretien-jardin"],
  description: "Chantier réel",
  photos: ["/photo.webp"],
  img: "/photo.webp",
  ordre: 0,
};
function mountAdmin() {
  const client = new QueryClient();
  const invalidation = vi.spyOn(client, "invalidateQueries");
  const Component = Route.options.component;
  if (!Component) throw new Error("Page admin absente");
  const result = render(
    <QueryClientProvider client={client}>
      <Component />
    </QueryClientProvider>,
  );
  return { ...result, client, invalidation };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.order.mockResolvedValue({ data: [chantier], error: null });
  mocks.insert.mockResolvedValue({ error: null });
  mocks.eq.mockResolvedValue({ error: null });
  mocks.remove.mockResolvedValue({ error: null });
  vi.spyOn(window, "alert").mockImplementation(() => {});
  vi.spyOn(window, "confirm").mockReturnValue(true);
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Enregistrement admin des prestations associées", () => {
  it("enregistre plusieurs prestations à la création sans dupliquer le chantier", async () => {
    const { container, invalidation, client } = mountAdmin();
    await screen.findByText("Projets en ligne (1)");
    fireEvent.change(screen.getByPlaceholderText("ex : Taille de haies"), {
      target: { value: "Entretien complet d’un jardin à Hérin" },
    });
    const upload = container.querySelector<HTMLInputElement>('input[type="file"]');
    if (!upload) throw new Error("Ajout photo absent");
    fireEvent.change(upload, {
      target: { files: [new File(["photo"], "photo.webp", { type: "image/webp" })] },
    });
    for (const label of ["Tonte de pelouse", "Taille de haies et arbustes", "Entretien de jardin"])
      fireEvent.click(screen.getByRole("button", { name: label }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Publier" })).not.toBeDisabled());
    fireEvent.click(screen.getByRole("button", { name: "Publier" }));
    await waitFor(() => expect(mocks.insert).toHaveBeenCalledTimes(1));
    expect(mocks.insert).toHaveBeenCalledWith([
      expect.objectContaining({
        prestations: ["tonte-pelouse", "taille-haies", "entretien-jardin"],
        img: "/photo.webp",
      }),
    ]);
    await waitFor(() =>
      expect(invalidation).toHaveBeenCalledWith({ queryKey: ["projets-publics"] }),
    );
    client.clear();
  });
  it("modifie les associations du même projet et actualise les pages publiques", async () => {
    const { invalidation, client } = mountAdmin();
    fireEvent.click(await screen.findByTitle("Modifier ce projet"));
    expect(screen.getByRole("button", { name: "Taille de haies et arbustes" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Tonte de pelouse" }));
    fireEvent.click(screen.getByRole("button", { name: "Taille de haies et arbustes" }));
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les modifications" }));
    await waitFor(() => expect(mocks.eq).toHaveBeenCalledWith("id", "jardin-herin"));
    expect(mocks.update).toHaveBeenCalledWith(
      expect.objectContaining({
        prestations: ["entretien-jardin", "tonte-pelouse"],
        photos: ["/photo.webp"],
      }),
    );
    expect(mocks.insert).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(invalidation).toHaveBeenCalledWith({ queryKey: ["projets-publics"] }),
    );
    client.clear();
  });
  it("supprime le chantier unique et invalide la liste partagée après confirmation", async () => {
    const { invalidation, client } = mountAdmin();
    fireEvent.click(await screen.findByTitle("Supprimer ce projet"));
    await waitFor(() => expect(mocks.remove).toHaveBeenCalledWith("id", "jardin-herin"));
    await waitFor(() =>
      expect(invalidation).toHaveBeenCalledWith({ queryKey: ["projets-publics"] }),
    );
    client.clear();
  });
  it("n’enregistre pas un projet sans prestation associée", async () => {
    const { client } = mountAdmin();
    fireEvent.click(await screen.findByTitle("Modifier ce projet"));
    for (const label of ["Taille de haies et arbustes", "Entretien de jardin"])
      fireEvent.click(screen.getByRole("button", { name: label }));
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les modifications" }));
    expect(mocks.update).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith(
      "Sélectionnez au moins une prestation associée au chantier.",
    );
    client.clear();
  });
});
