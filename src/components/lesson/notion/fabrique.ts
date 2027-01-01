import type { Etape } from "../types";
import type { Format, GabaritId, Reverbere, Source } from "./types";

// Briques communes aux notions : étapes, et réverbères qui se ressemblent d'une notion à l'autre.

export const fixe = (etape: Etape): Source => ({ source: "fixe", etape });
export const g = (gabarit: GabaritId | GabaritId[], format: Format): Source => ({ source: "genere", gabarit, format });
const bilan = (points: string[]) => fixe({ k: "bilan", points });

export function cours(titre: string, resume: string, accroche: string, etapes: Source[], defis = 6): Reverbere {
  return { type: "cours", titre, resume, accroche, puces: [`${etapes.length} étapes`, `${defis} défis`, `≈ ${etapes.length - 2} min`], etapes };
}

export function exercices(titre: string, resume: string, accroche: string, etapes: Source[], points: string[]): Reverbere {
  return { type: "exercices", titre, resume, accroche, puces: [`${etapes.length} défis`, `≈ ${etapes.length - 1} min`], etapes: [...etapes, bilan(points)] };
}

/** Court réverbère qui reprend un peu les notions précédentes, après les exercices de la notion. */
export function rappel(resume: string, etapes: Source[], points: string[]): Reverbere {
  return { type: "exercices", titre: "Petit retour en arrière", resume, accroche: "Avant le devoir, on vérifie qu'on n'a rien oublié ?", puces: ["6 défis", "≈ 5 min"], etapes: [...etapes, bilan(points)] };
}

/** DM : six questions sur les notions précédentes, puis quatre sur la notion. */
export function dm(etapes: Source[]): Reverbere {
  return {
    type: "dm",
    titre: "Devoir maison sur 10",
    resume: "Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.",
    accroche: "Prends ton temps, tu peux t'arrêter et revenir.",
    puces: ["10 questions", "sans limite de temps"],
    etapes,
  };
}

export function controle(etapes: Source[]): Reverbere {
  return {
    type: "controle",
    titre: "Contrôle sur 10",
    resume: "Dix questions d'une traite, sans aide. La correction vient à la fin.",
    accroche: "Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début.",
    puces: ["10 questions", "d'une seule fois"],
    etapes,
  };
}

/** Examen sur 20, à la fin d'un bloc de notions. */
export function examen(accroche: string, etapes: Source[]): Reverbere {
  return {
    type: "examen",
    titre: "Examen sur 20",
    resume: "Tout ce que tu sais sur les puissances, en 20 questions. La correction vient à la fin.",
    accroche,
    puces: ["20 questions", "tu peux t'arrêter et reprendre"],
    etapes,
  };
}
