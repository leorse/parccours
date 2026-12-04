import type { NiveauExamen, Recompense } from "../lesson/types";

// Paliers des lumières (cf. spec § 8.2) : la couleur de la récompense
// est celle de la lumière du réverbère.

export const LIGHTS: Record<Recompense, { nom: string; glass: string; halo: string | null; pill: string }> = {
  eteint: { nom: "éteint", glass: "#565a70", halo: null, pill: "#e7e1d3" },
  lueur: { nom: "lueurs", glass: "#fff1a8", halo: "#fff3b0", pill: "#fff1a8" },
  bronze: { nom: "bronze", glass: "#f0b27a", halo: "#f3a868", pill: "#f7cfaa" },
  argent: { nom: "argent", glass: "#eef3f9", halo: "#d3e3f7", pill: "#e3ebf5" },
  or: { nom: "or", glass: "#ffd23f", halo: "#ffc93c", pill: "#ffe48a" },
  platine: { nom: "platine", glass: "#f6fbff", halo: "#c6e4ff", pill: "#e4ebff" },
};

export const RANK: Recompense[] = ["eteint", "lueur", "bronze", "argent", "or", "platine"];

export const NIVEAUX: Record<NiveauExamen, { nom: string; badge: string; questions: number; sur: number }> = {
  doux: { nom: "Petit défi", badge: "Doux", questions: 5, sur: 5 },
  sur10: { nom: "Épreuve", badge: "Sur 10", questions: 10, sur: 10 },
  sur20: { nom: "Grand examen", badge: "Sur 20", questions: 20, sur: 20 },
};

/** Seuils bronze / argent / or (le platine est réservé au 20/20). */
export const SEUILS: Record<"sur10" | "sur20", [number, number, number]> = {
  sur10: [5, 7, 9],
  sur20: [10, 14, 17],
};

export function rewardFor(niveau: NiveauExamen, score: number): Recompense {
  if (niveau === "doux") return score > 0 ? "lueur" : "eteint";
  const [b, a, o] = SEUILS[niveau];
  if (niveau === "sur20" && score === 20) return "platine";
  if (score >= o) return "or";
  if (score >= a) return "argent";
  if (score >= b) return "bronze";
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
    [b, "de bronze"],
    [a, "d'argent"],
    [o, "d'or"],
  ];
  if (niveau === "sur20") tiers.push([20, "de platine"]);
  for (const [seuil, nom] of tiers) if (score < seuil) return { manque: seuil - score, nom };
  return null;
}
