import { PARCS_NOTIONS } from "../lesson/notion";
import { mulberry32 } from "../space/sky";

// Contenu provisoire d'un cours : ses parties (nombre de leçons dans chacune)
// et le nombre de leçons déjà vues (progression de l'élève, cf. lib/progress.ts).
export type ParkData = {
  /** Nombre de leçons de chaque partie, de la première (en bas du parc) à la dernière. */
  parts: number[];
  /** Leçons déjà vues, dans l'ordre ; la suivante est la seule sélectionnable. */
  seen: number;
  /** Titre de chaque partie, pour un parc de notions. */
  titres?: string[];
};

export function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

export function parkKey(subjectId: string, year: string, chapterIndex: number, courseIndex: number) {
  return `${subjectId}/${year}/${chapterIndex}/${courseIndex}`;
}

export function getPark(key: string, seen: number): ParkData {
  const rand = mulberry32(hash(key));
  // Un parc de notions a exactement ses réverbères : une partie par notion.
  const parts = PARCS_NOTIONS[key]?.map((n) => n.reverberes.length) ?? Array.from({ length: 2 + Math.floor(rand() * 2) }, () => 3 + Math.floor(rand() * 3));
  const total = parts.reduce((a, b) => a + b, 0);
  return { parts, seen: Math.min(seen, total), titres: PARCS_NOTIONS[key]?.map((n) => n.titre) };
}
