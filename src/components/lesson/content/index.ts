import type { Ami, Lecon, QuestionExamen } from "../types";
import { EXAMEN_DIVISIBILITE, LECONS_DIVISEURS } from "./divisibilite";
import { LECONS_GUERRE } from "./histoire";
import { LECONS_DROITES } from "./geometrie";
import { LECONS_IDENTITES } from "./algebre";

// Leçons rédigées, par parc ("matière/année/n° de chapitre/n° de cours"), dans l'ordre des réverbères.
// Contenu provisoire : tout est à faire relire par un enseignant avant la mise en ligne.
const LECONS: Record<string, Lecon[]> = {
  "math/3ème/0/0": LECONS_DIVISEURS,
  "histoire-geo/3ème/2/0": LECONS_GUERRE,
  "math/6ème/3/0": LECONS_DROITES,
  "math/3ème/7/1": LECONS_IDENTITES,
};

// Examens, par chapitre ("matière/année/n° de chapitre").
const EXAMENS: Record<string, { ami: Ami; questions: QuestionExamen[] }> = {
  "math/3ème/0": { ami: "noisette", questions: EXAMEN_DIVISIBILITE },
};

/** Leçon d'attente, tant que le contenu d'un réverbère n'est pas rédigé. */
function bientot(parkKey: string, index: number, coursTitre: string): Lecon {
  return {
    id: `${parkKey}/${index}`,
    type: "cours",
    titre: coursTitre,
    resume: "Le contenu de cette leçon est en cours d'écriture.",
    accroche: "Cette leçon arrive bientôt ! On allume quand même le réverbère ?",
    puces: ["2 étapes", "en préparation"],
    etapes: [
      {
        k: "carte",
        tag: "NOTION",
        titre: coursTitre,
        bulle: "Le prof de cette leçon n'est pas encore arrivé. Elle sera bientôt prête !",
        corps: [{ k: "texte", texte: "En attendant, tu peux revoir les leçons déjà allumées : touche un réverbère allumé dans le parc." }],
      },
      { k: "bilan", points: ["Cette leçon est en préparation.", "Reviens bientôt : de nouvelles leçons arrivent."] },
    ],
  };
}

/** Le parc a-t-il au moins une leçon rédigée ? */
export function aDesLecons(parkKey: string) {
  return !!LECONS[parkKey]?.length;
}

/** Leçons rédigées d'un parc, dans l'ordre des réverbères. */
export function getLecons(parkKey: string): Lecon[] {
  return LECONS[parkKey] ?? [];
}

export function getLesson(parkKey: string, index: number, coursTitre: string): Lecon {
  return LECONS[parkKey]?.[index] ?? bientot(parkKey, index, coursTitre);
}

export function getExam(chapterKey: string): (typeof EXAMENS)[string] | undefined {
  return EXAMENS[chapterKey];
}

export function chapterKey(subjectId: string, year: string, chapterIndex: number) {
  return `${subjectId}/${year}/${chapterIndex}`;
}
