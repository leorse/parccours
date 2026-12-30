import type { Lecon } from "../types";
import { N1 } from "./n1";
import { N2 } from "./n2";
import { N3 } from "./n3";
import { choisir, construire, nouvelleGraine, type Vus } from "./tirage";
import type { Notion, Reverbere } from "./types";

// Parcs construits à partir de notions : chaque notion est une partie du parc.
// Clé : "matière/année/n° de chapitre/n° de cours".
export const PARCS_NOTIONS: Record<string, Notion[]> = {
  "math/3ème/1/0": [N1, N2, N3], // bloc A « Comprendre les puissances » (N4 à N8 à rédiger, à ajouter à la fin)
};

export function getReverbere(parkKey: string, index: number): { notion: Notion; reverbere: Reverbere } | null {
  let i = index;
  for (const notion of PARCS_NOTIONS[parkKey] ?? []) {
    if (i < notion.reverberes.length) return { notion, reverbere: notion.reverberes[i] };
    i -= notion.reverberes.length;
  }
  return null;
}

/** Nouvel essai d'un réverbère de cours, d'exercices ou de problèmes. */
export function nouvelleLecon(id: string, notion: Notion, r: Reverbere & { type: Lecon["type"] }, vus: Vus): { lecon: Lecon; cles: string[] } {
  const graine = nouvelleGraine();
  const cles = choisir(r.etapes, graine, vus);
  return {
    cles,
    lecon: {
      id,
      type: r.type,
      titre: r.titre,
      resume: r.resume,
      accroche: r.accroche,
      puces: r.puces,
      ami: notion.ami,
      compteTout: true,
      etapes: construire(r.etapes, graine, cles)!,
    },
  };
}
