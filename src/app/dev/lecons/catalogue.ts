import { islandColor } from "@/components/chapters/island";
import { CHAPTERS } from "@/components/chapters/data";
import { getCourses } from "@/components/courses/data";
import { chapterKey, getExam, getLecons } from "@/components/lesson/content";
import { PARCS_NOTIONS } from "@/components/lesson/notion";
import { GABARITS } from "@/components/lesson/notion/gabarits";
import type { Notion, Reverbere, Source } from "@/components/lesson/notion/types";
import type { Ami, Etape, Lecon, QuestionExamen, QuestionOuverte } from "@/components/lesson/types";
import { parkKey } from "@/components/park/data";
import { SUBJECTS, YEARS } from "@/components/subjects/data";
import { mulberry32 } from "@/components/space/sky";

// Tout le contenu rédigé, à plat : leçons, exercices, DM, contrôles et examens de chapitre.
// Construit à partir des données de l'appli : un nouveau contenu y apparaît tout seul.

export type TypeItem = Reverbere["type"];

export const TYPES: Record<TypeItem, string> = {
  cours: "Cours",
  exercices: "Exercices",
  histoire: "Histoire",
  problemes: "Problèmes",
  dm: "DM",
  controle: "Contrôle",
  examen: "Examen",
};

export type Item = {
  /** "math/3ème/1/0|4" (parc et position du réverbère) ou "examen|math/3ème/0". */
  id: string;
  matiere: string;
  annee: string;
  /** Clé et nom du cours (ou du chapitre, pour un examen). */
  cours: string;
  coursNom: string;
  /** Titre de regroupement dans la liste : chapitre, cours et notion. */
  groupe: string;
  type: TypeItem;
  titre: string;
  resume: string;
  accroche: string;
  ami?: Ami;
  ground: string;
  label: string;
  numero: number;
  parc: string;
  sources: Source[];
  /** De quoi ouvrir le vrai écran de l'élève. */
  ecran: { k: "lecon"; lecon: Lecon } | { k: "notion"; notion: Notion; reverbere: Reverbere } | { k: "examen"; chapitre: string; ami: Ami; questions: QuestionExamen[] };
};

function catalogue(): Item[] {
  const out: Item[] = [];
  SUBJECTS.forEach((subject, s) =>
    YEARS.forEach((annee, y) =>
      (CHAPTERS[subject.id]?.[y] ?? []).forEach((chapitre, c) => {
        const commun = { matiere: subject.id, annee, ground: islandColor(s, c), label: `${subject.name} · ${annee} · ${chapitre}` };
        getCourses(subject.id, annee, c).forEach((nom, k) => {
          const parc = parkKey(subject.id, annee, c, k);
          const base = { ...commun, parc, cours: parc, coursNom: `${chapitre} › ${nom}` };
          let index = 0;
          for (const notion of PARCS_NOTIONS[parc] ?? []) {
            for (const reverbere of notion.reverberes) {
              const { type, titre, resume, accroche, etapes } = reverbere;
              out.push({ ...base, id: `${parc}|${index}`, groupe: `${nom} · ${notion.id} ${notion.titre}`, type, titre, resume, accroche, ami: notion.ami, numero: ++index, sources: etapes, ecran: { k: "notion", notion, reverbere } });
            }
          }
          // Un parc de notions masque ses leçons « simples », comme dans l'appli.
          if (index) return;
          getLecons(parc).forEach((lecon, i) => {
            const { type, titre, resume, accroche, ami } = lecon;
            out.push({ ...base, id: `${parc}|${i}`, groupe: `${chapitre} · ${nom}`, type, titre, resume, accroche, ami, numero: i + 1, sources: lecon.etapes.map((etape) => ({ source: "fixe", etape })), ecran: { k: "lecon", lecon } });
          });
        });
        const cle = chapterKey(subject.id, annee, c);
        const examen = getExam(cle);
        if (examen) {
          const resume = `${examen.questions.length} questions, tirées au sort à chaque épreuve.`;
          out.push({ ...commun, id: `examen|${cle}`, parc: cle, cours: cle, coursNom: `${chapitre} › Examen`, groupe: `${chapitre} · Examen`, type: "examen", titre: chapitre, resume, accroche: "", ami: examen.ami, numero: 1, sources: [], ecran: { k: "examen", chapitre: cle, ...examen } });
        }
      }),
    ),
  );
  return out;
}

export const ITEMS = catalogue();

const avecIA = (s: Source) => (s.source === "fixe" ? s.etape.k === "ouverte" || (s.etape.k === "monologue" && !!s.etape.suite) : s.format === "ouverte" || s.format === "monologue");

export const nbIA = (item: Item) => item.sources.filter(avecIA).length;

/** variantes : toutes les formes que le tirage peut donner (une seule pour une question fixe). */
export type QuestionIA = { item: Item; etape: number; gabarit?: string; variantes: QuestionOuverte[] };

/** Toutes les questions ouvertes d'une leçon, une par étape et par gabarit possible. */
export function questionsIA(item: Item): QuestionIA[] {
  const out: QuestionIA[] = [];
  item.sources.forEach((s, i) => {
    if (!avecIA(s)) return;
    const ajouter = (etapes: (Etape | undefined)[], gabarit?: string) => {
      const parTexte = new Map<string, QuestionOuverte>();
      for (const e of etapes) {
        const q = e?.k === "ouverte" ? e : e?.k === "monologue" ? e.suite : undefined;
        if (q && !parTexte.has(q.question)) parTexte.set(q.question, q);
      }
      if (parTexte.size) out.push({ item, etape: i + 1, gabarit, variantes: [...parTexte.values()] });
    };
    if (s.source === "fixe") return ajouter([s.etape]);
    for (const id of Array.isArray(s.gabarit) ? s.gabarit : [s.gabarit]) {
      const g = GABARITS[id];
      const tirages = g.tirages().filter((t) => !s.n || g.exposant?.(t) === s.n);
      ajouter(tirages.map((t) => g.formats[s.format]?.(t, mulberry32(1))), id);
    }
  });
  return out;
}
