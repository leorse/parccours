import { aideGribouille, calcule, cleDe, nb, ouverte, pw, qcm, saisie, suite, vraiFaux } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N8, « la puissance d'un produit ».

type T = { a: number; b: number; n: number };
const paires = (max: number) => suite(2, max).flatMap((a) => suite(a + 1, max).map((b) => ({ a, b })));
const B = (): T[] => paires(9).flatMap((p) => suite(2, 6).map((n) => ({ ...p, n })));
const cle = ({ a, b, n }: T) => `${a}^${n}*${b}^${n}`;
const couples = ({ a, b, n }: T) => [cleDe(a * b, n)];
const base = { tirages: B, cle, couples };

const expr = ({ a, b, n }: T) => `${pw(a, n)} × ${pw(b, n)}`;
const compte = ({ a, b, n }: T) => `${n} paires (${a} × ${b}), donc ${n} facteurs égaux à ${a * b} : ${pw(a * b, n)}.`;
const fausses = ({ a, b, n }: T): [string, string][] => [
  [pw(a * b, 2 * n), `On n'additionne pas les exposants ici : il y a ${n} paires, donc ${n} facteurs.`],
  [pw(a + b, n), `On multiplie les bases, on ne les additionne pas : ${a} × ${b} = ${a * b}.`],
];
const DEUX = "L'exposant s'applique aux deux facteurs.";

const G1: Gabarit<T> = {
  libelle: "Regrouper les bases",
  ...base,
  formats: {
    nombre: (t) => saisie("Trouve la base", [`${expr(t)} = `, `^{${t.n}}`], t.a * t.b, [[t.a + t.b, `On multiplie les bases : on forme des paires ${t.a} × ${t.b}.`]], compte(t), `Chaque ${t.a} trouve un ${t.b}.`),
  },
};

const G2: Gabarit<T> = {
  libelle: "Écrire un produit de même exposant",
  ...base,
  formats: {
    qcm: (t, alea) => qcm(`${expr(t)} = ?`, pw(t.a * t.b, t.n), fausses(t), compte(t), alea),
    ouverte: (t) =>
      ouverte(
        `Explique pourquoi ${expr(t)} est égal à ${pw(t.a * t.b, t.n)}.`,
        [
          [`Tu parles des paires ${t.a} × ${t.b}`, `Parle des paires ${t.a} × ${t.b}`, `paire|regroup|(?<![\\d^])${t.a} ?(×|x|\\*|fois|et|avec) ?${t.b}`],
          [`Tu dis qu'il y en a ${t.n}`, "Dis combien il y a de paires", `${t.n} (paires|fois|groupes|facteurs)|meme exposant|${["", "", "deux", "trois", "quatre", "cinq", "six"][t.n]} (paires|fois|groupes|facteurs)`],
          [`Tu conclus à ${t.n} facteurs égaux à ${t.a * t.b}`, `Conclus : quel est le nombre répété ?`, `${t.a * t.b}`],
        ],
        `On range les facteurs par paires : ${t.a} × ${t.b} = ${t.a * t.b}. Il y a ${t.n} paires, donc ${t.n} facteurs ${t.a * t.b} : ${pw(t.a * t.b, t.n)}.`,
        `additionn\\w* (les|leurs) (exposants|bases)|${calcule(t.n, "\\+|plus", t.n)}`,
      ),
  },
};

const G3: Gabarit<T> = {
  libelle: "Développer la puissance d'un produit",
  ...base,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `${pw(`(${t.a} × ${t.b})`, t.n)} = ?`,
        expr(t),
        [
          [`${t.a} × ${pw(t.b, t.n)}`, DEUX],
          [`${pw(t.a, t.n)} × ${t.b}`, DEUX],
          [`${pw(t.a, t.n)} + ${pw(t.b, t.n)}`, "Cela reste une multiplication."],
        ],
        `Chaque facteur est répété ${t.n} fois : ${expr(t)}.`,
        alea,
      ),
  },
};

const G4: Gabarit<T & { vrai: boolean }> = {
  libelle: "Juger un produit de même exposant",
  tirages: () => B().flatMap((t) => [true, false].map((vrai) => ({ ...t, vrai }))),
  cle: (t) => `${cle(t)}${t.vrai ? "=" : "≠"}`,
  couples,
  formats: { vraiFaux: (t) => vraiFaux(expr(t), pw(t.a * t.b, t.vrai ? t.n : 2 * t.n), t.vrai, compte(t)) },
};

const G5: Gabarit<T> = {
  libelle: "Corriger un produit de même exposant",
  ...base,
  formats: {
    dialogue: (t, alea) => aideGribouille(expr(t), `${t.a} × ${t.b} = ${t.a * t.b} et ${t.n} + ${t.n} = ${2 * t.n}, donc ${pw(t.a * t.b, 2 * t.n)} !`, pw(t.a * t.b, t.n), fausses(t), compte(t), `Chaque ${t.a} prend un ${t.b} : ça fait ${t.n} paires. J'ai compris !`, alea),
  },
};

const G6: Gabarit<{ n: number }> = {
  libelle: "Utiliser l'astuce du 10",
  tirages: () => suite(2, 6).map((n) => ({ n })),
  cle: ({ n }) => `2^${n}*5^${n}`,
  couples: ({ n }) => [cleDe(10, n)],
  formats: {
    nombre: ({ n }) => saisie("Calcule astucieusement", [`${pw(2, n)} × ${pw(5, n)} = `, ""], 10 ** n, [[7 ** n, "On multiplie les bases : 2 × 5 = 10."], [10 * n, `On ne multiplie pas par l'exposant : calcule ${pw(10, n)}.`], [10 ** (n - 1), "Il manque un zéro."], [10 ** (n + 1), "Il y a un zéro de trop."]], `${pw("(2 × 5)", n)} = ${pw(10, n)} = ${nb(10 ** n)}.`, "2 × 5 = 10."),
  },
};

const G7: Gabarit<T> = {
  libelle: "Séparer une puissance en deux",
  tirages: () => [[2, 3], [2, 5], [2, 7], [3, 5], [3, 7]].flatMap(([a, b]) => suite(3, 6).map((n) => ({ a, b, n }))),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `${pw(t.a * t.b, t.n)} = ?`,
        expr(t),
        [
          [`${pw(t.a, t.n)} × ${t.b}`, DEUX],
          [pw(`(${t.a} + ${t.b})`, t.n), `${t.a} + ${t.b} ne fait pas ${t.a * t.b}.`],
        ],
        `${t.a * t.b} = ${t.a} × ${t.b}, donc ${pw(t.a * t.b, t.n)} = ${expr(t)}.`,
        alea,
      ),
  },
};

const G8: Gabarit<T> = {
  libelle: "Trouver l'intrus parmi des produits de même exposant",
  tirages: () => paires(9).filter(({ a, b }) => a * b <= 10).flatMap((p) => suite(2, 4).map((n) => ({ ...p, n }))),
  cle,
  couples,
  formats: {
    qcm: (t, alea) => {
      const ab = t.a * t.b;
      const v = nb(ab ** t.n);
      const egale = `Celle-ci vaut bien ${v}. Cherche celle qui vaut autre chose.`;
      return qcm("Trouve l'intrus", pw(ab, 2 * t.n), [[expr(t), egale], [pw(ab, t.n), egale], [v, egale]], `Les trois autres valent ${v}, c'est-à-dire ${pw(ab, t.n)}.`, alea, { tag: "L'intrus", grille: true });
    },
  },
};

const PREMIERS = [2, 3, 5, 7];
const G9: Gabarit<T> = {
  libelle: "Reconnaître quand on peut regrouper les bases",
  tirages: () => PREMIERS.flatMap((a) => PREMIERS.filter((b) => b !== a).flatMap((b) => suite(2, 5).map((n) => ({ a, b, n })))),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `Lequel s'écrit avec une seule puissance de ${t.a * t.b} ?`,
        expr(t),
        [
          [`${pw(t.a, t.n)} × ${pw(t.b, t.n + 1)}`, `Les exposants sont différents : il reste un ${t.b} sans paire.`],
          [`${pw(t.a, t.n)} + ${pw(t.b, t.n)}`, "C'est une addition : la règle ne s'applique pas."],
        ],
        `Même exposant et multiplication : ${expr(t)} = ${pw(t.a * t.b, t.n)}.`,
        alea,
      ),
  },
};

const sepDiv = (t: T) => `${pw(t.a * t.b, t.n)} / ${pw(t.b, t.n)}`;
const DIVISE = (t: T) => `On divise les bases : ${t.a * t.b} ÷ ${t.b} = ${t.a}.`;
/** (a × b)ⁿ / bⁿ = aⁿ. a = b = 2 est exclu : 4 − 2 = 4 ÷ 2, le piège donnerait la bonne réponse. */
const G10: Gabarit<T> = {
  libelle: "Diviser avec le même exposant",
  tirages: () => suite(2, 9).flatMap((a) => suite(2, 9).filter((b) => a * b <= 45 && !(a === 2 && b === 2)).flatMap((b) => suite(2, 6).map((n) => ({ a, b, n })))),
  cle: (t) => `${t.a * t.b}^${t.n}/${t.b}^${t.n}`,
  couples: ({ a, n }) => [cleDe(a, n)],
  formats: {
    nombre: (t) => saisie("Trouve la base", [`${sepDiv(t)} = `, `^{${t.n}}`], t.a, [[t.a * t.b - t.b, "On divise les bases, on ne les soustrait pas."], [t.a * t.b * t.b, "C'est une division, pas une multiplication."]], DIVISE(t), "L'exposant est le même en haut et en bas : regarde les bases."),
    qcm: (t, alea) =>
      qcm(
        `${sepDiv(t)} = ?`,
        pw(t.a, t.n),
        [
          [pw(t.a, 0), "On soustrait les exposants quand la base est la même. Ici, c'est l'exposant qui est le même."],
          [pw(t.a * t.b - t.b, t.n), "On divise les bases, on ne les soustrait pas."],
        ],
        `${DIVISE(t)} L'exposant ne change pas : ${pw(t.a, t.n)}.`,
        alea,
      ),
  },
};

const P1: Gabarit<T> = {
  libelle: "Problème : feuilles et gouttes",
  tirages: () => paires(5).flatMap((p) => suite(2, 6).map((n) => ({ ...p, n }))),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `Au départ, il y a 1 feuille avec 1 goutte. Chaque jour, le nombre de feuilles est multiplié par ${t.a}, et le nombre de gouttes par feuille est multiplié par ${t.b}. Combien y a-t-il de gouttes en tout après **${t.n} jours** ?`,
        pw(t.a * t.b, t.n),
        [
          [pw(t.a * t.b, 2 * t.n), `Chaque jour, le total est multiplié une seule fois par ${t.a * t.b}.`],
          [pw(t.a + t.b, t.n), `On multiplie les deux nombres : ${t.a} × ${t.b}.`],
        ],
        `${expr(t)} = ${pw(t.a * t.b, t.n)}.`,
        alea,
      ),
  },
};

export const GABARITS_N8 = { "N8-G1": G1, "N8-G2": G2, "N8-G3": G3, "N8-G4": G4, "N8-G5": G5, "N8-G6": G6, "N8-G7": G7, "N8-G8": G8, "N8-G9": G9, "N8-G10": G10, "N8-P1": P1 };
