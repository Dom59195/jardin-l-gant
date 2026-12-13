import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { mediaDetailsSchema } from "./editorial-admin";
import { prestationsDuProjet } from "./prestations-projets";

const projetPublic = z
  .object({
    id: z.string(),
    titre: z.string(),
    lieu: z.string(),
    type: z.string(),
    prestations: z.array(z.string()).nullable().optional(),
    img: z.string(),
    media_details: mediaDetailsSchema.optional().default({}),
    photos: z.array(z.string()),
    description: z.string().nullable(),
    duree: z.string().nullable(),
    surface: z.string().nullable(),
    resultat: z.string().nullable(),
    etapes: z.array(z.object({ jour: z.string(), texte: z.string() })).nullable(),
  })
  .transform(({ description, duree, surface, resultat, etapes, ...projet }) => ({
    ...projet,
    prestations: prestationsDuProjet(projet),
    ...(description !== null ? { description } : {}),
    ...(duree !== null ? { duree } : {}),
    ...(surface !== null ? { surface } : {}),
    ...(resultat !== null ? { resultat } : {}),
    ...(etapes !== null ? { etapes } : {}),
  }));

export const projetsQuery = queryOptions({
  queryKey: ["projets-publics"],
  staleTime: 60_000,
  gcTime: 300_000,
  retry: 1,
  queryFn: async ({ signal }) => {
    // Public SELECT only: no session lookup, owner data, or privileged key.
    const url = new URL("/rest/v1/projets", import.meta.env["VITE_SUPABASE_URL"]);
    url.searchParams.set(
      "select",
      "id,titre,lieu,type,prestations,media_details,img,photos,description,duree,surface,resultat,etapes",
    );
    url.searchParams.set("order", "ordre.asc");
    const response = await fetch(url, {
      signal,
      headers: { apikey: import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] },
    });
    if (!response.ok) throw new Error("Les projets ne peuvent pas être chargés pour le moment.");
    const projets = z.array(projetPublic).parse(await response.json());
    // Warm the first covers during link preloading, without blocking navigation.
    if (typeof Image !== "undefined") {
      for (const projet of projets.slice(0, 2)) {
        const image = new Image();
        image.decoding = "async";
        image.src = projet.img;
      }
    }
    return projets;
  },
});
