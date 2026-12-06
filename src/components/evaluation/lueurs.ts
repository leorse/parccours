import type { Recompense } from "../lesson/types";

// Étoiles, étoile platine et lueurs d'un DM ou d'un contrôle sur 10. Le réverbère garde son meilleur niveau.

/** 0 = éteint, 1 à 3 = étoiles, 4 = platine. */
export const LUMIERES_10: Recompense[] = ["eteint", "etoile1", "etoile2", "etoile3", "platine"];
/** Lueurs d'un premier essai, par lumière. */
export const VALEURS = [10, 40, 70, 100, 150];
export const SEUILS_10 = [5, 7, 9, 10];
const PRIME_PROGRES = 15;

export function palier(note: number) {
  return SEUILS_10.filter((s) => note >= s).length;
}

/** `meilleur` : lumière déjà obtenue, ou null au premier essai. */
export function gain(nouveau: number, meilleur: number | null) {
  if (meilleur === null) return VALEURS[nouveau];
  if (nouveau > meilleur) return VALEURS[nouveau] - VALEURS[meilleur] + PRIME_PROGRES;
  return VALEURS[nouveau] / 5;
}
