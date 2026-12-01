import communes from "@/data/communes-nord.json";

export type Commune = { nom: string; codesPostaux: string[] };

function normaliser(texte: string) {
  return texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function distance(a: string, b: string) {
  let ligne = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i];
    for (let j = 1; j <= b.length; j++) {
      suivante[j] = Math.min(
        (ligne[j] ?? 0) + 1,
        (suivante[j - 1] ?? 0) + 1,
        (ligne[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    ligne = suivante;
  }
  return ligne[b.length] ?? a.length;
}

export function suggererCommunes(saisie: string): Commune[] {
  const recherche = normaliser(saisie.replace(/\s*\([^)]*\)\s*$/, ""));
  if (recherche.length < 2) return [];
  return communes.map((commune) => {
    const nom = normaliser(commune.nom);
    const score = nom === recherche ? 0 : nom.startsWith(recherche) ? 1 : nom.includes(recherche) ? 2 :
      recherche.length >= 4 && distance(recherche, nom) <= 2 ? 3 + distance(recherche, nom) : 100;
    return { commune, score };
  }).filter(({ score }) => score < 100)
    .sort((a, b) => a.score - b.score || a.commune.nom.localeCompare(b.commune.nom, "fr"))
    .slice(0, 8).map(({ commune }) => commune);
}

export function libelleCommune(commune: Commune) {
  return `${commune.nom} (${commune.codesPostaux.join(" / ")})`;
}