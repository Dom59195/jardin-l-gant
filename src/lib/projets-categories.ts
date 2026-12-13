import { filtrerParPrestation } from "./prestations-projets";

export const categorieTaille = "taille-haies-arbustes" as const;

export function filtrerProjets<T extends { titre: string; type: string }>(
  projets: T[],
  categorie?: string,
): T[] {
  return filtrerParPrestation(projets, categorie);
}
