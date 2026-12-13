import { z } from "zod";

export const prestationIds = [
  "tonte-pelouse",
  "taille-haies",
  "debroussaillage",
  "entretien-jardin",
  "plantation-amenagement",
] as const;
export type ServiceSlug = (typeof prestationIds)[number];
export const prestationsProjet = [
  { id: "tonte-pelouse", label: "Tonte de pelouse", terms: ["tonte", "gazon", "pelouse"] },
  {
    id: "taille-haies",
    label: "Taille de haies et arbustes",
    terms: ["haie", "taille", "arbuste"],
  },
  { id: "debroussaillage", label: "Débroussaillage", terms: ["debroussaillage", "debroussailler"] },
  {
    id: "entretien-jardin",
    label: "Entretien de jardin",
    terms: ["entretien", "arbuste", "massif", "gazon"],
  },
  {
    id: "plantation-amenagement",
    label: "Plantation et aménagement paysager",
    terms: ["plantation", "amenagement", "massif"],
  },
] satisfies { id: ServiceSlug; label: string; terms: string[] }[];

export const prestationsSelectionSchema = z
  .array(z.enum(prestationIds))
  .min(1)
  .max(5)
  .refine(
    (values) => new Set(values).size === values.length,
    "Chaque prestation ne doit être sélectionnée qu’une fois.",
  );

type ProjetAssocie = { titre: string; type: string; prestations?: string[] | null | undefined };
export function normaliserPrestation(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function prestationsDuProjet(projet: ProjetAssocie): ServiceSlug[] {
  // Explicit associations always win, including an empty list: never guess extra work.
  if (projet.prestations != null) {
    return prestationIds.filter((id) => projet.prestations?.includes(id));
  }
  const texte = normaliserPrestation(`${projet.type} ${projet.titre}`);
  return prestationsProjet
    .filter((service) => service.terms.some((term) => texte.includes(term)))
    .map((service) => service.id);
}

export function correspondPrestation(projet: ProjetAssocie, id: ServiceSlug) {
  return prestationsDuProjet(projet).includes(id);
}

export function filtrerParPrestation<T extends ProjetAssocie>(
  projets: T[],
  categorie?: string,
): T[] {
  if (!categorie) return projets;
  const normalisee = normaliserPrestation(categorie);
  const alias: Record<string, ServiceSlug> = {
    "taille de haie": "taille-haies",
    "taille de haies": "taille-haies",
    "taille-haies-arbustes": "taille-haies",
    tonte: "tonte-pelouse",
    entretien: "entretien-jardin",
    amenagement: "plantation-amenagement",
    plantation: "plantation-amenagement",
  };
  const service =
    prestationsProjet.find(
      (item) => item.id === categorie || normaliserPrestation(item.label) === normalisee,
    )?.id ?? alias[normalisee];
  return service
    ? projets.filter((projet) => correspondPrestation(projet, service))
    : projets.filter((projet) => normaliserPrestation(projet.type).includes(normalisee));
}
