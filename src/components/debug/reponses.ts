import { EXOS } from "@/lib/facto/engine";
import type { Etape, QuestionExamen } from "../lesson/types";

// Ce que le mode debug affiche pour la question courante : la bonne réponse et, quand il y en a,
// le résultat des calculs. Les textes sont en clair (pas de ^{..}), faits pour être lus d'un coup d'œil.

const lettre = (i: number) => "ABCDEFGH"[i] ?? String(i + 1);
const exp = (t: string) => t.replace(/\^\{([^}]*)\}/g, "^$1");

export function reponseEtape(e: Etape): string[] {
  switch (e.k) {
    case "qcm":
      return [`${lettre(e.bonne)} — ${e.options[e.bonne].texte}`].map(exp);
    case "nombre":
      return [`${e.attendu}`, `${e.phrase[0]}${e.exposant ? "^" : ""}${e.attendu}${e.phrase[1]}`].map(exp);
    case "trous":
      return [e.phrase.map((s, i) => s + (i < e.attendus.length ? `[${e.attendus[i]}]` : "")).join("")].map(exp);
    case "ordre":
      return e.ordre.map((id, i) => `${i + 1}. ${e.items.find((it) => it.id === id)?.texte ?? id}`).map(exp);
    case "saisie":
      return [e.attendu];
    case "probleme": {
      const r = e.base ** e.exposant;
      return [`${e.base}^${e.exposant} = ${r}${e.unite ? ` ${e.unite}` : ""}`, `base ${e.base} · exposant ${e.exposant} · résultat ${r}`];
    }
    case "ouverte":
      return [e.suggestion, ...e.criteres.map((c) => `✓ ${c.ok}`)];
    case "monologue":
      return e.suite ? [e.suite.suggestion, ...e.suite.criteres.map((c) => `✓ ${c.ok}`)] : [];
    case "dialogue":
      return e.repliques.flatMap((r) => (r.qui === "question" ? [`${r.texte} → ${lettre(r.bonne)} — ${r.options[r.bonne]}`] : []));
    case "calcul": {
      const x = EXOS[e.exo];
      return x ? [x.titre, `départ : ${x.depart}`, ...x.indices.slice(-1)] : [`exercice ${e.exo}`];
    }
    default:
      return [];
  }
}

export function reponseExamen(q: QuestionExamen): string[] {
  return [`${lettre(q.bonne)} — ${q.options[q.bonne]}`];
}
