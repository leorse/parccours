import type { Etape } from "../lesson/types";

// Correction pure d'une réponse. Une réponse est une liste de chaînes :
// qcm [n° d'option] · saisie, nombre, ouverte [texte] · trous [mot par trou]
// ordre [ids] · probleme [base, exposant, résultat].

export function lireNombre(text: string | undefined): number | null {
  const t = (text ?? "").replace(/\s/g, "");
  return /^\d+$/.test(t) ? Number(t) : null;
}

const mot = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/^(un|une|le|la) /, "");

export function repondu(e: Etape, r: string[] | null | undefined): boolean {
  if (!r) return false;
  switch (e.k) {
    case "trous":
      return e.attendus.every((_, i) => !!r[i]);
    case "ordre":
      return r.length === e.ordre.length;
    case "probleme":
      return [0, 1, 2].every((i) => lireNombre(r[i]) !== null);
    case "nombre":
      return lireNombre(r[0]) !== null;
    default:
      return !!r[0]?.trim();
  }
}

/** Les questions ouvertes ne passent pas ici : elles sont analysées par Lumi. */
export function corriger(e: Etape, r: string[] | null | undefined): boolean {
  if (!r || !repondu(e, r)) return false;
  switch (e.k) {
    case "qcm":
      return Number(r[0]) === e.bonne;
    case "saisie":
      return mot(r[0]) === mot(e.attendu);
    case "nombre":
      return lireNombre(r[0]) === e.attendu;
    case "trous":
      return e.attendus.every((a, i) => r[i] === a);
    case "ordre":
      return e.ordre.every((id, i) => r[i] === id);
    case "probleme":
      return lireNombre(r[0]) === e.base && lireNombre(r[1]) === e.exposant && lireNombre(r[2]) === e.base ** e.exposant;
    default:
      return false;
  }
}

export function enonce(e: Etape): string {
  switch (e.k) {
    case "qcm":
      return [e.enonce, e.contexte, e.phrase].filter(Boolean).join(" — ");
    case "nombre":
      return `${e.titre} : ${e.phrase[0]}${e.exposant ? "^{▢}" : "▢"}${e.phrase[1]}`;
    case "trous":
      return `${e.titre} : ${e.phrase.map((s, i) => s + (i < e.attendus.length ? (e.exposants?.includes(i) ? "^{▢}" : "▢") : "")).join("")}`;
    case "ordre":
      return `${e.titre} : ${e.items.map((it) => it.texte).join(" ; ")}`;
    case "probleme":
      return e.enonce;
    case "saisie":
      return `${e.contexte} ${e.phrase.join("▢")}`;
    case "ouverte":
      return e.question;
    default:
      return "";
  }
}

export function texteReponse(e: Etape, r: string[] | null | undefined): string {
  if (!r || !repondu(e, r)) return "aucune";
  switch (e.k) {
    case "qcm":
      return e.options[Number(r[0])].texte;
    case "trous":
      return r.map((m, i) => (e.exposants?.includes(i) ? `exposant ${m}` : m)).join(" ; ");
    case "ordre":
      return r.map((id) => e.items.find((it) => it.id === id)?.texte).join(" ; ");
    case "probleme":
      return `${r[0]}^{${r[1]}} = ${r[2]}`;
    default:
      return r[0];
  }
}

export function solution(e: Etape): string {
  switch (e.k) {
    case "qcm":
      return e.options[e.bonne].texte;
    case "saisie":
      return e.attendu;
    case "ouverte":
      return e.suggestion;
    case "nombre":
    case "trous":
    case "ordre":
    case "probleme":
      return e.explication;
    default:
      return "";
  }
}
