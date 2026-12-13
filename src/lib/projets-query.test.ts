import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import { projetsQuery } from "./projets-query";

const projet = {
  id: "chantier-reel",
  titre: "Taille de haie",
  lieu: "Hérin",
  type: "Taille de haie",
  img: "/photo.jpg",
  photos: ["/photo.jpg"],
  description: "Haie taillée",
  duree: null,
  surface: null,
  resultat: null,
  etapes: null,
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

function setup() {
  vi.stubEnv("VITE_SUPABASE_URL", "https://public.example.com");
  vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "public-test-key");
  const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify([projet])));
  vi.stubGlobal("fetch", fetcher);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return { client, fetcher };
}

describe("Chargement public des projets", () => {
  it("réutilise les projets préchargés lors de la navigation et du retour", async () => {
    const { client, fetcher } = setup();
    await client.prefetchQuery(projetsQuery);
    const first = await client.ensureQueryData(projetsQuery);
    const retour = await client.ensureQueryData(projetsQuery);
    expect(first[0]?.id).toBe("chantier-reel");
    expect(retour).toEqual(first);
    expect(fetcher).toHaveBeenCalledTimes(1);
    client.clear();
  });

  it("ne remplace jamais une erreur par des projets provisoires ou une liste vide", async () => {
    const { client, fetcher } = setup();
    fetcher.mockResolvedValue(new Response("indisponible", { status: 503 }));
    await expect(client.fetchQuery({ ...projetsQuery, retry: false })).rejects.toThrow();
    expect(client.getQueryData(projetsQuery.queryKey)).toBeUndefined();
    client.clear();
  });
  it("lit les associations explicites et garde les champs nullables d’un ancien chantier compatibles", async () => {
    const { client, fetcher } = setup();
    fetcher.mockResolvedValue(
      new Response(
        JSON.stringify([
          { ...projet, prestations: ["tonte-pelouse", "taille-haies"], description: null },
          { ...projet, id: "ancien", prestations: null },
        ]),
      ),
    );
    const rows = await client.fetchQuery(projetsQuery);
    expect(rows[0]?.prestations).toEqual(["tonte-pelouse", "taille-haies"]);
    expect(rows[0]).not.toHaveProperty("description");
    expect(rows[1]?.prestations).toEqual(["taille-haies"]);
    expect(new URL(String(fetcher.mock.calls[0]?.[0])).searchParams.get("select")).toContain(
      "prestations",
    );
    client.clear();
  });
});
