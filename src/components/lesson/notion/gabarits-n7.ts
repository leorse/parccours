import { aideGribouille, calcule, cleDe, melange, ouverte, pw, qcm, saisie, suite, vraiFaux } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N7, « la puissance d'une puissance ».

type T = { a: number; m: number; n: number };
/** m = n = 2 est exclu : m × n = m + n. */
const W = (): T[] => suite(2, 10).flatMap((a) => suite(2, 5).flatMap((m) => suite(2, 5).filter((n) => m * n !== m + n).map((n) => ({ a, m, n }))));
const cle = ({ a, m, n }: T) => `(${a}^${m})^${n}`;
const couples = ({ a, m, n }: T) => [cleDe(a, m * n)];
const base = { tirages: W, cle, couples };

const expr = ({ a, m, n }: T) => pw(`(${pw(a, m)})`, n);
const compte = ({ m, n }: T) => `${n} paquets de ${m} facteurs : ${m * n} facteurs.`;
const AJOUTE = ({ m, n }: T) => `On additionne pour un produit. Ici, il y a ${n} paquets de ${m}.`;
/** Troisième piège : m puissance n s'il reste crédible, sinon les deux exposants collés (4 et 5 → 45). */
const troisieme = ({ m, n }: T): [number, string] => (m ** n <= 32 ? [m ** n, `${m ** n}, c'est ${pw(m, n)}. On multiplie les exposants : ${m} × ${n}.`] : [10 * m + n, `On ne colle pas les exposants, on les multiplie : ${m} × ${n}.`]);
const fausses = (t: T): [string, string][] => {
  const [e, message] = troisieme(t);
  return [
    [pw(t.a, t.m + t.n), AJOUTE(t)],
    [pw(t.a, e), message],
  ];
};

const G1: Gabarit<T> = {
  libelle: "Calculer la puissance d'une puissance",
  ...base,
  formats: {
    nombre: (t) => saisie("Trouve l'exposant", [`${expr(t)} = ${t.a}`, ""], t.m * t.n, [[t.m + t.n, AJOUTE(t)], troisieme(t)], compte(t), `${pw(t.a, t.m)} est répété ${t.n} fois.`, true),
  },
};

const G2: Gabarit<T> = {
  libelle: "Écrire une puissance de puissance",
  ...base,
  formats: {
    qcm: (t, alea) => qcm(`${expr(t)} = ?`, pw(t.a, t.m * t.n), fausses(t), compte(t), alea),
    ouverte: (t) =>
      ouverte(
        `Explique pourquoi ${expr(t)} est égal à ${pw(t.a, t.m * t.n)}.`,
        [
          [`Tu dis que ${pw(t.a, t.m)} est répété ${t.n} fois`, `Dis combien de fois ${pw(t.a, t.m)} est répété`, `${t.n} (fois|paquets|groupes)|repet|paquet`],
          [`Tu multiplies ${t.m} par ${t.n}`, `Dis comment on obtient ${t.m * t.n}`, `${t.m} ?(×|x|\\*|fois) ?${t.n}|${t.n} ?(×|x|\\*|fois|paquets de) ?${t.m}|multipli`],
          [`Tu conclus à ${t.m * t.n} facteurs égaux à ${t.a}`, "Conclus : combien de facteurs en tout ?", `${t.m * t.n}`],
        ],
        `${expr(t)}, c'est ${pw(t.a, t.m)} répété ${t.n} fois : ${t.n} paquets de ${t.m} facteurs, donc ${t.m * t.n} facteurs. C'est ${pw(t.a, t.m * t.n)}.`,
        // m = n : « 5 + 5 + 5… » compte des paquets, ce n'est pas une erreur.
        `additionn\\w* (les|leurs) exposants${t.m === t.n ? "" : `|${calcule(t.m, "\\+|plus", t.n)}`}`,
      ),
  },
};

const G3: Gabarit<T & { vrai: boolean }> = {
  libelle: "Juger une puissance de puissance",
  tirages: () => W().flatMap((t) => [true, false].map((vrai) => ({ ...t, vrai }))),
  cle: (t) => `${cle(t)}${t.vrai ? "=" : "≠"}`,
  couples,
  formats: { vraiFaux: (t) => vraiFaux(expr(t), pw(t.a, t.vrai ? t.m * t.n : t.m + t.n), t.vrai, compte(t)) },
};

const G4: Gabarit<T> = {
  libelle: "Corriger une puissance de puissance",
  ...base,
  formats: {
    dialogue: (t, alea) => aideGribouille(expr(t), `${t.m} + ${t.n} = ${t.m + t.n}, donc ${pw(t.a, t.m + t.n)} !`, pw(t.a, t.m * t.n), fausses(t), compte(t), "Des paquets, ça se multiplie. J'ai compris !", alea),
  },
};

const G5: Gabarit<T> = {
  libelle: "Distinguer produit et puissance de puissance",
  tirages: W,
  cle,
  couples: ({ a, m, n }) => [cleDe(a, m + n), cleDe(a, m * n)],
  formats: {
    trous: (t, alea) => {
      const { a, m, n } = t;
      const sens = "Un produit met les facteurs bout à bout. Les parenthèses font des paquets.";
      return {
        k: "trous",
        titre: "Additionner ou multiplier ?",
        phrase: [`${pw(a, m)} × ${pw(a, n)} = ${a}`, ` et ${expr(t)} = ${a}`, ""],
        mots: melange([String(m + n), String(m * n), `${m}${n}`], alea),
        attendus: [String(m + n), String(m * n)],
        exposants: [0, 1],
        pieges: { [`${m}${n}`]: "On ne colle pas les exposants : on les additionne ou on les multiplie.", [String(m + n)]: sens, [String(m * n)]: sens },
        explication: `Produit : ${m} + ${n} = ${m + n}. Puissance de puissance : ${m} × ${n} = ${m * n}.`,
        indice: sens,
      };
    },
  },
};

const G6: Gabarit<T> = {
  libelle: "Puissance d'une puissance négative",
  tirages: W,
  cle: ({ a, m, n }) => `(${a}^-${m})^${n}`,
  couples: ({ a, m, n }) => [cleDe(a, -m * n)],
  formats: {
    qcm: ({ a, m, n }, alea) =>
      qcm(
        `${pw(`(${pw(a, -m)})`, n)} = ?`,
        pw(a, -m * n),
        [
          [pw(a, m * n), "Chaque paquet a un exposant négatif : le résultat aussi."],
          [pw(a, n - m), "On multiplie les exposants, on ne les additionne pas."],
        ],
        `(−${m}) × ${n} = −${m * n}.`,
        alea,
      ),
  },
};

const G7: Gabarit<T> = {
  libelle: "Trouver le nombre de paquets",
  ...base,
  formats: {
    nombre: ({ a, m, n }) => saisie("Trouve l'exposant manquant", [`(${pw(a, m)})`, ` = ${pw(a, m * n)}`], n, [[m * n - m, `Cherche combien de paquets de ${m} il faut pour faire ${m * n}.`], [m * n, `Chaque paquet contient déjà ${m} facteurs.`]], `${m} × ${n} = ${m * n}.`, `Combien de paquets de ${m} dans ${m * n} ?`, true),
  },
};

const PAIRES = [[2, 3], [2, 4], [2, 5], [3, 4], [3, 5]];
const G8: Gabarit<T> = {
  libelle: "Trouver l'intrus parmi des puissances de puissances",
  tirages: () => suite(2, 9).flatMap((a) => PAIRES.map(([m, n]) => ({ a, m, n }))),
  cle,
  couples,
  formats: {
    qcm: (t, alea) => {
      const { a, m, n } = t;
      const egale = `Celle-ci vaut bien ${pw(a, m * n)}. Cherche celle qui vaut autre chose.`;
      return qcm("Trouve l'intrus", `${pw(a, m)} × ${pw(a, n)}`, [[expr(t), egale], [expr({ a, m: n, n: m }), egale], [pw(a, m * n), egale]], `${m} + ${n} = ${m + n} : celle-ci vaut ${pw(a, m + n)}, les autres ${pw(a, m * n)}.`, alea, { tag: "L'intrus", grille: true });
    },
  },
};

const G9: Gabarit<T> = {
  libelle: "Choisir la bonne règle",
  tirages: () => W().filter(({ m, n }) => m !== n),
  cle,
  couples,
  formats: {
    qcm: (t, alea) => {
      const { a, m, n } = t;
      const [x, y] = [Math.max(m, n), Math.min(m, n)];
      return qcm(
        `Laquelle vaut ${pw(a, m * n)} ?`,
        expr(t),
        [
          [`${pw(a, m)} × ${pw(a, n)}`, `Pour un produit, on additionne les exposants : ${pw(a, m + n)}.`],
          [`${pw(a, x)} / ${pw(a, y)}`, `Pour un quotient, on soustrait les exposants : ${pw(a, x - y)}.`],
        ],
        compte(t),
        alea,
      );
    },
  },
};

const P1: Gabarit<T> = {
  libelle: "Problème : des paquets de jours",
  tirages: () => [2, 3].flatMap((a) => suite(2, 7).flatMap((m) => suite(2, 4).filter((n) => m * n !== m + n).map((n) => ({ a, m, n })))),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `En ${t.m} jours, le nombre de nénuphars est multiplié par ${pw(t.a, t.m)}. Par combien est-il multiplié après **${t.n} paquets de ${t.m} jours** ?`,
        pw(t.a, t.m * t.n),
        [
          [pw(t.a, t.m + t.n), `Compte les jours : ${t.n} paquets de ${t.m}.`],
          [`${t.n} × ${pw(t.a, t.m)}`, "À chaque paquet, on multiplie : on n'additionne pas."],
        ],
        `${t.n} × ${t.m} = ${t.m * t.n} jours : ${expr(t)} = ${pw(t.a, t.m * t.n)}.`,
        alea,
      ),
  },
};

export const GABARITS_N7 = { "N7-G1": G1, "N7-G2": G2, "N7-G3": G3, "N7-G4": G4, "N7-G5": G5, "N7-G6": G6, "N7-G7": G7, "N7-G8": G8, "N7-G9": G9, "N7-P1": P1 };
