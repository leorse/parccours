import type { Critere, Etape, Option } from "../types";

// Outils communs aux gabarits de toutes les notions.

/** 12 345 → « 12 345 » (espace insécable). */
export const nb = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export function melange<T>(items: T[], alea: () => number) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Messages par valeur fausse. Deux pièges qui tombent sur le même nombre partagent leur message. */
export function pieges(bonne: number, liste: [number, string][]) {
  const out: Record<string, string> = {};
  for (const [v, message] of liste) {
    if (v === bonne || v < 0) continue;
    out[v] = out[v] ? `${out[v]} ${message}` : message;
  }
  return out;
}

export function qcm(enonce: string, bonne: string, fausses: [string, string][], explication: string, alea: () => number, extra: { contexte?: string; phrase?: string; grille?: boolean; tag?: string } = {}): Etape {
  const options: Option[] = melange([{ texte: bonne }, ...fausses.map(([texte, pourquoi]) => ({ texte, pourquoi }))], alea);
  return { k: "qcm", enonce, options, bonne: options.findIndex((o) => o.texte === bonne), explication, ...extra };
}

/** Couple (a, n) : la puissance a^n. */
export type P = { a: number; n: number };

export function grille(a0: number, a1: number, n0: number, n1: number, garde: (p: P) => boolean = () => true) {
  const out: P[] = [];
  for (let a = a0; a <= a1; a++) for (let n = n0; n <= n1; n++) if (garde({ a, n })) out.push({ a, n });
  return out;
}

/** C : couples de calcul (a de 2 à 10, a^n ≤ 1 000, sans 2^2). */
export const C = () => grille(2, 10, 2, 9, (p) => p.a ** p.n <= 1000 && !(p.a === 2 && p.n === 2));
/** E : couples d'écriture (a ≠ n, sans 2^4 ni 4^2 : a^n et n^a restent différents). */
export const E = () => grille(2, 9, 2, 5, ({ a, n }) => a !== n && !(a * n === 8 && a + n === 6));

/** Rang dans une suite : 1^{er}, 2^{e}… */
export const rang = (n: number) => (n === 1 ? "1^{er}" : `${n}^{e}`);

/** Signe moins typographique (le clavier de l'élève ne l'accepte pas : QCM ou trous). */
export const MOINS = "−";
const signe = (e: number | string) => String(e).replace("-", MOINS);
/** a^e, prêt à afficher, avec un vrai signe moins si l'exposant est négatif. */
export const pw = (a: number | string, e: number | string) => `${a}^{${signe(e)}}`;
/** Clé d'une puissance, pour ne pas la réutiliser dans un essai. */
export const cleDe = (a: number, e: number) => `${a}^${e}`;
export const suite = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_, i) => de + i);

/** Question à réponse saisie au clavier (en position d'exposant si `exposant`). */
export function saisie(titre: string, phrase: [string, string], attendu: number, fausses: [number, string][], explication: string, indice: string, exposant = false): Etape {
  return { k: "nombre", titre, phrase, exposant, attendu, pieges: pieges(attendu, fausses.filter(([v]) => Number.isInteger(v))), explication, indice };
}

export function vraiFaux(gauche: string, droite: string, vrai: boolean, explication: string): Etape {
  return {
    k: "qcm",
    tag: "Vrai ou faux",
    enonce: "Cette égalité est-elle vraie ?",
    contexte: `${gauche} = ${droite}`,
    options: [
      { texte: "Vrai", pourquoi: explication },
      { texte: "Faux", pourquoi: explication },
    ],
    bonne: vrai ? 0 : 1,
    explication,
  };
}

/** Gribouille se trompe sur `calcul` ; l'élève choisit la bonne écriture. */
export function aideGribouille(calcul: string, erreur: string, bonne: string, fausses: [string, string][], ok: string, fin: string, alea: () => number): Etape {
  const options = melange([{ texte: bonne, ko: "" }, ...fausses.map(([texte, ko]) => ({ texte, ko }))], alea);
  return {
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: `Gribouille, combien vaut ${calcul} ?` },
      { qui: "gribouille", texte: erreur },
      { qui: "question", texte: `Aide Gribouille : combien vaut ${calcul} ?`, options: options.map((x) => x.texte), bonne: options.findIndex((x) => !x.ko), ok: `Oui ! ${ok}`, ko: ok, kos: options.map((x) => x.ko) },
      { qui: "gribouille", texte: fin, humeur: "contente" },
    ],
  };
}

/** Deux nombres multipliés (ou additionnés) entre eux, sans lire l'exposant ou la base d'une puissance voisine. */
export const calcule = (x: number, signe: string, y: number) => `(?<![\\d^])${x} ?(${signe}) ?${y}(?! ?\\^|\\d)`;

/** Question rédigée : chaque critère est [acquis, manque, repli par mots-clés], le premier est le raisonnement. */
export function ouverte(question: string, criteres: [string, string, string][], suggestion: string, erreur?: string): Etape {
  return { k: "ouverte", question, criteres: criteres.map(([ok, manque, re]): Critere => ({ ok, manque, re })), suggestion, erreur };
}
