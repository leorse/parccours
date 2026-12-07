import type { NiveauExamen, Recompense } from "../lesson/types";

// Paliers des récompenses : 1, 2 ou 3 étoiles, et une étoile platine pour le niveau maximal.
// Le halo du réverbère prend la forme des étoiles (cf. space/stars.tsx).

export const LIGHTS: Record<Recompense, { nom: string; glass: string; halo: string | null; pill: string }> = {
  eteint: { nom: "éteint", glass: "#565a70", halo: null, pill: "#e7e1d3" },
  lueur: { nom: "lueurs", glass: "#fff1a8", halo: "#fff3b0", pill: "#fff1a8" },
  etoile1: { nom: "1 étoile", glass: "#ffd23f", halo: "#ffc93c", pill: "#ffe48a" },
  etoile2: { nom: "2 étoiles", glass: "#ffd23f", halo: "#ffc93c", pill: "#ffe48a" },
  etoile3: { nom: "3 étoiles", glass: "#ffd23f", halo: "#ffc93c", pill: "#ffe48a" },
  platine: { nom: "l'étoile de platine", glass: "#f6fbff", halo: "#c6e4ff", pill: "#e4ebff" },
};

/** Nombre d'étoiles du halo (0 : pas d'étoile). */
export const ETOILES: Record<Recompense, 0 | 1 | 2 | 3> = { eteint: 0, lueur: 0, etoile1: 1, etoile2: 2, etoile3: 3, platine: 0 };

export const RANK: Recompense[] = ["eteint", "lueur", "etoile1", "etoile2", "etoile3", "platine"];

export const NIVEAUX: Record<NiveauExamen, { nom: string; badge: string; questions: number; sur: number }> = {
  doux: { nom: "Petit défi", badge: "Doux", questions: 5, sur: 5 },
  sur10: { nom: "Épreuve", badge: "Sur 10", questions: 10, sur: 10 },
  sur20: { nom: "Grand examen", badge: "Sur 20", questions: 20, sur: 20 },
};

/** Seuils 1 / 2 / 3 étoiles (le platine est réservé au 20/20). */
export const SEUILS: Record<"sur10" | "sur20", [number, number, number]> = {
  sur10: [5, 7, 9],
  sur20: [10, 14, 17],
};

export function rewardFor(niveau: NiveauExamen, score: number): Recompense {
  if (niveau === "doux") return score > 0 ? "lueur" : "eteint";
  const [b, a, o] = SEUILS[niveau];
  if (niveau === "sur20" && score === 20) return "platine";
  if (score >= o) return "etoile3";
  if (score >= a) return "etoile2";
  if (score >= b) return "etoile1";
  return "eteint";
}

/** Meilleure lumière obtenue au chapitre, toutes épreuves confondues (grand réverbère). */
export function bestReward(levels: Partial<Record<NiveauExamen, number>> | undefined): Recompense {
  if (!levels) return "eteint";
  let best: Recompense = "eteint";
  for (const [niveau, score] of Object.entries(levels) as [NiveauExamen, number][]) {
    const r = rewardFor(niveau, score);
    if (RANK.indexOf(r) > RANK.indexOf(best)) best = r;
  }
  return best;
}

/** Prochain palier à atteindre : « encore N points pour la lumière d'or ». */
export function nextTier(niveau: "sur10" | "sur20", score: number): { manque: number; nom: string } | null {
  const [b, a, o] = SEUILS[niveau];
  const tiers: [number, string][] = [
    [b, "1 étoile"],
    [a, "2 étoiles"],
    [o, "3 étoiles"],
  ];
  if (niveau === "sur20") tiers.push([20, "l'étoile de platine"]);
  for (const [seuil, nom] of tiers) if (score < seuil) return { manque: seuil - score, nom };
  return null;
}
