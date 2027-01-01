import { SEUILS } from "../exam/rewards";
import type { TypeEvaluation } from "../lesson/notion/types";
import type { Recompense } from "../lesson/types";

// Étoiles, étoile platine et lueurs d'un DM ou d'un contrôle sur 10, ou d'un examen sur 20. Le réverbère garde son meilleur niveau.

/** 0 = éteint, 1 à 3 = étoiles, 4 = platine. */
export const LUMIERES_10: Recompense[] = ["eteint", "etoile1", "etoile2", "etoile3", "platine"];
/** Lueurs d'un premier essai, par lumière. */
export const VALEURS = [10, 40, 70, 100, 150];
/** Note maximale de l'évaluation. */
export type Sur = 10 | 20;
/** Notes à atteindre : 1, 2, 3 étoiles, puis platine. */
export const PALIERS: Record<Sur, number[]> = { 10: [...SEUILS.sur10, 10], 20: [...SEUILS.sur20, 20] };
const PRIME_PROGRES = 15;

/** Note maximale d'un réverbère noté ; `null` pour une leçon ordinaire. */
export const surDe = (type: string | undefined): Sur | null => (type === "examen" ? 20 : type === "dm" || type === "controle" ? 10 : null);
export const estEvaluation = (type: string): type is TypeEvaluation => surDe(type) !== null;

export function palier(note: number, sur: Sur) {
  return PALIERS[sur].filter((s) => note >= s).length;
}

/** Un examen sur 20 rapporte le double. `meilleur` : lumière déjà obtenue, ou null au premier essai. */
export function gain(nouveau: number, meilleur: number | null, sur: Sur) {
  const fois = sur / 10;
  if (meilleur === null) return fois * VALEURS[nouveau];
  if (nouveau > meilleur) return fois * (VALEURS[nouveau] - VALEURS[meilleur]) + PRIME_PROGRES;
  return (fois * VALEURS[nouveau]) / 5;
}
