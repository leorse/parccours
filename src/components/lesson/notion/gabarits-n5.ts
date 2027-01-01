import { MOINS, aideGribouille, calcule, cleDe, nb, ouverte, pw, qcm, saisie, suite, vraiFaux } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N5, « multiplier deux puissances de même base ».

type T = { a: number; m: number; n: number };
/** m = n = 2 est exclu : m + n = m × n. */
const tous = (bases: number[]) => (): T[] => bases.flatMap((a) => suite(2, 6).flatMap((m) => suite(2, 6).filter((n) => m * n !== m + n).map((n) => ({ a, m, n }))));
const M = tous(suite(2, 10));
const cle = ({ a, m, n }: T) => `${a}^${m}*${a}^${n}`;
const couples = ({ a, m, n }: T) => [cleDe(a, m + n)];
const base = { tirages: M, cle, couples };

const expr = ({ a, m, n }: T) => `${pw(a, m)} × ${pw(a, n)}`;
const compte = ({ a, m, n }: T) => `${m} facteurs puis ${n} facteurs : ${m + n} facteurs égaux à ${a}.`;
const fausses = ({ a, m, n }: T): [string, string][] => [
  [pw(a, m * n), `On ne multiplie pas les exposants : ${m} facteurs puis ${n} facteurs.`],
  [pw(a * a, m + n), `On répète toujours ${a} : la base ne change pas.`],
];

const G1: Gabarit<T> = {
  libelle: "Multiplier deux puissances de même base",
  ...base,
  formats: {
    nombre: (t) => saisie("Trouve l'exposant", [`${expr(t)} = ${t.a}`, ""], t.m + t.n, [[t.m * t.n, `On ne multiplie pas les exposants : ${t.m} facteurs puis ${t.n} facteurs.`]], compte(t), "Compte tous les facteurs, bout à bout.", true),
  },
};

const G2: Gabarit<T> = {
  libelle: "Écrire un produit avec une seule puissance",
  ...base,
  formats: {
    qcm: (t, alea) => qcm(`${expr(t)} = ?`, pw(t.a, t.m + t.n), fausses(t), compte(t), alea),
    ouverte: (t) =>
      ouverte(
        `Explique pourquoi ${expr(t)} est égal à ${pw(t.a, t.m + t.n)}.`,
        [
          ["Tu parles des facteurs, ou des multiplications", "Parle des facteurs", "facteur|repet|multiplications|(?<!\\^)\\b(\\d|deux|trois|quatre|cinq|six) fois|(\\d) ?[x×*] ?\\2 ?[x×*]"],
          [`Tu additionnes ${t.m} et ${t.n}`, `Dis comment on obtient ${t.m + t.n} à partir de ${t.m} et ${t.n}`, `${t.m} ?(\\+|plus|et|puis) ?${t.n}|${t.n} ?(\\+|plus|et|puis) ?${t.m}|addition|ajout|somme`],
          [`Tu conclus à ${t.m + t.n} facteurs égaux à ${t.a}`, `Conclus : combien de facteurs en tout ?`, `${t.m + t.n}`],
        ],
        `${pw(t.a, t.m)}, c'est ${t.m} facteurs ${t.a}, et ${pw(t.a, t.n)}, c'est ${t.n} facteurs ${t.a}. En tout, ${t.m} + ${t.n} = ${t.m + t.n} facteurs : ${pw(t.a, t.m + t.n)}.`,
        `multipli\\w* (les|leurs) exposants|${calcule(t.m, "x|×|\\*", t.n)}`,
      ),
  },
};

const G3: Gabarit<T & { vrai: boolean }> = {
  libelle: "Juger un produit de puissances",
  tirages: () => M().flatMap((t) => [true, false].map((vrai) => ({ ...t, vrai }))),
  cle: (t) => `${cle(t)}${t.vrai ? "=" : "≠"}`,
  couples,
  formats: { vraiFaux: (t) => vraiFaux(expr(t), pw(t.a, t.vrai ? t.m + t.n : t.m * t.n), t.vrai, compte(t)) },
};

const G4: Gabarit<T & { dit: 0 | 1 }> = {
  libelle: "Corriger un produit de puissances",
  tirages: () => M().flatMap((t) => ([0, 1] as const).map((dit) => ({ ...t, dit }))),
  cle: (t) => `${cle(t)}/${t.dit}`,
  couples,
  formats: {
    dialogue: (t, alea) => {
      const { a, m, n, dit } = t;
      const erreur = dit === 0 ? `${m} × ${n} = ${m * n}, donc ${pw(a, m * n)} !` : `${a} × ${a} = ${a * a} et ${m} + ${n} = ${m + n}, donc ${pw(a * a, m + n)} !`;
      return aideGribouille(expr(t), erreur, pw(a, m + n), fausses(t), compte(t), "On met tous les facteurs bout à bout. J'ai compris !", alea);
    },
  },
};

const G5: Gabarit<{ a: number; n: number }> = {
  libelle: "Multiplier par la base",
  tirages: () => suite(2, 10).flatMap((a) => suite(2, 8).map((n) => ({ a, n }))),
  cle: ({ a, n }) => `${a}*${a}^${n}`,
  couples: ({ a, n }) => [cleDe(a, n + 1)],
  formats: {
    nombre: ({ a, n }) => saisie("Trouve l'exposant", [`${a} × ${pw(a, n)} = ${a}`, ""], n + 1, [[n, `Le premier ${a} compte aussi : ${a} = ${pw(a, 1)}.`]], `${a} = ${pw(a, 1)}, donc 1 + ${n} = ${n + 1} facteurs.`, `${a} tout seul, c'est ${pw(a, 1)}.`, true),
  },
};

const G6: Gabarit<{ m: number; n: number }> = {
  libelle: "Multiplier avec un exposant négatif",
  tirages: () => suite(3, 9).flatMap((m) => suite(1, 6).filter((n) => m > n).map((n) => ({ m, n }))),
  cle: ({ m, n }) => `10^${m}*10^-${n}`,
  couples: ({ m, n }) => [cleDe(10, m - n)],
  formats: {
    nombre: ({ m, n }) =>
      saisie("Trouve l'exposant", [`${pw(10, m)} × ${pw(10, -n)} = 10`, ""], m - n, [[m + n, `L'exposant ${MOINS}${n} est négatif : ${m} + (${MOINS}${n}).`], [m * n, "On additionne les exposants, on ne les multiplie pas."]], `${m} + (${MOINS}${n}) = ${m - n}.`, "On additionne les exposants, avec leur signe.", true),
  },
};

const G7: Gabarit<T> = {
  libelle: "Trouver l'exposant manquant d'un produit",
  ...base,
  formats: {
    nombre: ({ a, m, n }) =>
      saisie("Trouve l'exposant manquant", [`${pw(a, m)} × ${a}`, ` = ${pw(a, m + n)}`], n, [[m + n, `Il y a déjà ${m} facteurs.`], [2 * m + n, `Cherche combien il manque pour arriver à ${m + n}.`]], `${m} + ${n} = ${m + n}.`, `Il faut ${m + n} facteurs en tout, et il y en a déjà ${m}.`, true),
  },
};

const G8: Gabarit<{ a: number; s: number }> = {
  libelle: "Trouver l'intrus parmi des produits",
  tirages: () => suite(2, 9).flatMap((a) => suite(5, 8).map((s) => ({ a, s }))),
  cle: ({ a, s }) => cleDe(a, s),
  couples: ({ a, s }) => [cleDe(a, s), cleDe(a, s + 1)],
  formats: {
    qcm: ({ a, s }, alea) => {
      const egale = `Celle-ci vaut bien ${pw(a, s)}. Cherche celle qui vaut autre chose.`;
      return qcm("Trouve l'intrus", `${pw(a, 2)} × ${pw(a, s - 1)}`, [[`${a} × ${pw(a, s - 1)}`, egale], [`${pw(a, 2)} × ${pw(a, s - 2)}`, egale], [`${pw(a, 3)} × ${pw(a, s - 3)}`, egale]], `2 + ${s - 1} = ${s + 1} : celle-ci vaut ${pw(a, s + 1)}, les autres ${pw(a, s)}.`, alea, { tag: "L'intrus", grille: true });
    },
  },
};

const PREMIERS = [2, 3, 5, 7];
const G9: Gabarit<T & { b: number }> = {
  libelle: "Reconnaître quand on peut regrouper",
  tirages: () => PREMIERS.flatMap((a) => PREMIERS.filter((b) => b !== a).flatMap((b) => suite(2, 5).flatMap((m) => suite(2, 5).filter((n) => n !== m).map((n) => ({ a, b, m, n }))))),
  cle: (t) => `${cle(t)}/${t.b}`,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `Lequel s'écrit avec une seule puissance de ${t.a} ?`,
        expr(t),
        [
          [`${pw(t.a, t.m)} × ${pw(t.b, t.n)}`, `Les bases sont différentes : ${t.a} et ${t.b}.`],
          [`${pw(t.a, t.m)} + ${pw(t.a, t.n)}`, "C'est une addition : la règle ne s'applique pas."],
        ],
        `Même base et multiplication : ${expr(t)} = ${pw(t.a, t.m + t.n)}.`,
        alea,
      ),
  },
};

/** Sommes calculables à la main : [base, plus grand exposant]. */
const SOMMES = [[2, 7], [3, 4], [4, 3], [5, 3], [6, 3], [10, 4]];
const G10: Gabarit<T> = {
  libelle: "Additionner deux puissances",
  tirages: () => SOMMES.flatMap(([a, x]) => suite(2, x).flatMap((m) => suite(m + 1, x).map((n) => ({ a, m, n })))),
  cle: ({ a, m, n }) => `${a}^${m}+${a}^${n}`,
  couples: ({ a, m, n }) => [cleDe(a, m), cleDe(a, n)],
  formats: {
    nombre: ({ a, m, n }) => {
      const [x, y] = [a ** m, a ** n];
      const calcule = "Il n'y a pas de règle pour l'addition : calcule chaque puissance, puis additionne.";
      return saisie("Calcule cette addition", [`${pw(a, m)} + ${pw(a, n)} = `, ""], x + y, [[a ** (m + n), `C'est le résultat de ${pw(a, m)} × ${pw(a, n)}. Ici, on additionne.`], [(2 * a) ** (m + n), calcule], [a ** (m * n), calcule]], `${nb(x)} + ${nb(y)} = ${nb(x + y)}.`, calcule);
    },
  },
};

const P1: Gabarit<T> = {
  libelle: "Problème : les jours s'additionnent",
  tirages: tous([2, 3]),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `Le nombre de nénuphars est multiplié par ${t.a} chaque jour, pendant **${t.m} jours**, puis encore pendant **${t.n} jours**. Par combien est-il multiplié en tout ?`,
        pw(t.a, t.m + t.n),
        [
          [pw(t.a, t.m * t.n), `On compte les jours : ${t.m} + ${t.n}.`],
          [`${pw(t.a, t.m)} + ${pw(t.a, t.n)}`, "Chaque jour on multiplie : on n'additionne pas."],
        ],
        `${t.m} + ${t.n} = ${t.m + t.n} jours : ${expr(t)} = ${pw(t.a, t.m + t.n)}.`,
        alea,
      ),
  },
};

export const GABARITS_N5 = { "N5-G1": G1, "N5-G2": G2, "N5-G3": G3, "N5-G4": G4, "N5-G5": G5, "N5-G6": G6, "N5-G7": G7, "N5-G8": G8, "N5-G9": G9, "N5-G10": G10, "N5-P1": P1 };
