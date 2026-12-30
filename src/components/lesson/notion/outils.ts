import type { Etape, Option } from "../types";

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
