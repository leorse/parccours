import { CHAPTERS } from "../chapters/data";
import { getCourses } from "../courses/data";
import { YEARS } from "../subjects/data";
import { aDesLecons } from "./content";
import { PARCS_NOTIONS } from "./notion";

// Ce qui a au moins une leçon rédigée. Calculé depuis le contenu : rien à tenir à jour à la main.

export function coursDisponible(subjectId: string, year: string, chapterIndex: number, courseIndex: number) {
  const key = `${subjectId}/${year}/${chapterIndex}/${courseIndex}`;
  return !!PARCS_NOTIONS[key]?.length || aDesLecons(key);
}

export function chapitreDisponible(subjectId: string, year: string, chapterIndex: number) {
  return getCourses(subjectId, year, chapterIndex).some((_, i) => coursDisponible(subjectId, year, chapterIndex, i));
}

export function planeteDisponible(subjectId: string, year: string) {
  const chapitres = CHAPTERS[subjectId]?.[YEARS.indexOf(year)] ?? [];
  return chapitres.some((_, i) => chapitreDisponible(subjectId, year, i));
}
