import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AdminAvisClients } from "./admin-avis-clients";

const mocks = vi.hoisted(() => ({
  order: vi.fn(),
  insert: vi.fn(),
  session: vi.fn(),
  send: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      select: () => ({ order: mocks.order }),
      insert: mocks.insert,
    }),
    auth: { getSession: mocks.session },
  },
}));
vi.mock("@/lib/avis-google.functions", () => ({ envoyerDemandeAvis: mocks.send }));

const client = {
  id: "11000000-0000-4000-8000-000000000001",
  quote_id: "11000000-0000-4000-8000-000000000002",
  nom: "Marie Dupont",
  email: "marie@example.invalid",
  created_at: "2026-12-19T00:00:00Z",
  avis_envoye_at: null,
  avis_en_cours: false,
};

beforeEach(() => {
  vi.clearAllMocks();
  mocks.order.mockResolvedValue({ data: [client], error: null });
  mocks.session.mockResolvedValue({ data: { session: { access_token: "session-administrateur-de-test" } } });
  mocks.send.mockResolvedValue({ sent: true });
});

afterEach(() => cleanup());

describe("Suivi automatique des avis Google", () => {
  it("affiche le client issu du devis sans envoyer d’avis avant le clic de l’administrateur", async () => {
    render(<AdminAvisClients />);

    expect(await screen.findByText("Marie Dupont")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "marie@example.invalid" })).toHaveAttribute("href", "mailto:marie@example.invalid");
    expect(screen.getByText(/Les devis avec une adresse e-mail apparaissent automatiquement ici/)).toBeInTheDocument();
    expect(mocks.send).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Envoyer la demande d’avis" }));
    await waitFor(() => expect(mocks.send).toHaveBeenCalledWith({
      data: { clientId: client.id, accessToken: "session-administrateur-de-test" },
    }));
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });
});
