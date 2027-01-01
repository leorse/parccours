import { cleDe, pw, saisie, suite } from "./outils";
import type { Gabarit } from "./types";

// Gabarits propres à l'examen des puissances : deux règles à la suite.

type T = { a: number; m: number; n: number; p: number };
/** m = n = 2 est exclu : 2 + 2 = 2 × 2, le piège donnerait la bonne réponse. */
const tirages = (max: number, garde: (t: T) => boolean) =>
  suite(2, 10).flatMap((a) => suite(2, max).flatMap((m) => suite(2, max).flatMap((n) => suite(2, 5).map((p) => ({ a, m, n, p }))))).filter((t) => !(t.m === 2 && t.n === 2) && garde(t));

const G1: Gabarit<T> = {
  libelle: "Enchaîner un produit et un quotient",
  // p différent de m et de n : sinon tout se simplifie d'un coup.
  tirages: () => tirages(6, ({ m, n, p }) => m + n - p >= 2 && p !== m && p !== n),
  cle: ({ a, m, n, p }) => `${a}^${m}*${a}^${n}/${a}^${p}`,
  couples: ({ a, m, n, p }) => [cleDe(a, m + n - p)],
  formats: {
    nombre: ({ a, m, n, p }) =>
      saisie(
        "Trouve l'exposant",
        [`(${pw(a, m)} × ${pw(a, n)}) / ${pw(a, p)} = ${a}`, ""],
        m + n - p,
        [[m + n + p, "Pour diviser, on soustrait l'exposant du bas."], [m * n - p, "Pour un produit, on additionne les exposants."]],
        `${m} + ${n} = ${m + n}, puis ${m + n} − ${p} = ${m + n - p}.`,
        "Commence par la parenthèse.",
        true,
      ),
  },
};

const G2: Gabarit<T> = {
  libelle: "Enchaîner une puissance de puissance et un produit",
  tirages: () => tirages(4, () => true),
  cle: ({ a, m, n, p }) => `(${a}^${m})^${n}*${a}^${p}`,
  couples: ({ a, m, n, p }) => [cleDe(a, m * n + p)],
  formats: {
    nombre: ({ a, m, n, p }) =>
      saisie(
        "Trouve l'exposant",
        [`${pw(`(${pw(a, m)})`, n)} × ${pw(a, p)} = ${a}`, ""],
        m * n + p,
        [[m + n + p, `${pw(`(${pw(a, m)})`, n)}, ce sont ${n} paquets de ${m} facteurs : on multiplie.`], [m * n * p, "Ensuite, c'est un produit : on ajoute les exposants."]],
        `${m} × ${n} = ${m * n}, puis ${m * n} + ${p} = ${m * n + p}.`,
        "Commence par la puissance de puissance.",
        true,
      ),
  },
};

export const GABARITS_EXAMEN = { "EX-G1": G1, "EX-G2": G2 };
