import { MOINS, aideGribouille, cleDe, ouverte, pw, qcm, saisie, suite, vraiFaux } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N6, « diviser deux puissances de même base ».

type T = { a: number; m: number; n: number };
/** Plus de facteurs en haut ; 4 et 2 sont exclus : 4 − 2 = 4 ÷ 2. */
const haut = (bases: number[]) => (): T[] => bases.flatMap((a) => suite(3, 9).flatMap((m) => suite(2, m - 1).filter((n) => m / n !== m - n).map((n) => ({ a, m, n }))));
const Q = haut(suite(2, 10));
/** Plus de facteurs en bas. */
const BAS = (): T[] => suite(2, 10).flatMap((a) => suite(2, 6).flatMap((m) => suite(3, 8).filter((n) => m < n).map((n) => ({ a, m, n }))));
const cle = ({ a, m, n }: T) => `${a}^${m}/${a}^${n}`;
const couples = ({ a, m, n }: T) => [cleDe(a, m - n)];

const expr = ({ a, m, n }: T) => `${pw(a, m)} / ${pw(a, n)}`;
const fact = (n: number) => (n === 1 ? "1 facteur" : `${n} facteurs`);
const reste = ({ a, m, n }: T) =>
  m > n ? `${fact(n)} se simplifient : ${m} − ${n} = ${m - n}, il reste ${pw(a, m - n)}.` : `${m} − ${n} = ${MOINS}${n - m} : il reste ${fact(n - m)} en bas, donc ${pw(a, m - n)}.`;
const PLUS = "On additionne les exposants pour une multiplication. Ici, on divise.";
const faussesBas = ({ a, m, n }: T): [string, string][] => [
  [pw(a, n - m), `Il y a plus de facteurs en bas : ${m} − ${n}, l'exposant est négatif.`],
  [pw(a, m + n), PLUS],
];

const G1: Gabarit<T> = {
  libelle: "Diviser deux puissances de même base",
  tirages: Q,
  cle,
  couples,
  formats: {
    nombre: (t) => saisie("Trouve l'exposant", [`${expr(t)} = ${t.a}`, ""], t.m - t.n, [[t.m + t.n, PLUS], [t.m / t.n, "On ne divise pas les exposants : on simplifie les facteurs."]], reste(t), "Simplifie les facteurs communs, puis compte ceux qui restent.", true),
  },
};

/** m multiple de n : le piège « diviser les exposants » est toujours proposé. */
const G2: Gabarit<T> = {
  libelle: "Écrire un quotient avec une seule puissance",
  tirages: () => Q().filter(({ m, n }) => m % n === 0),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `${expr(t)} = ?`,
        pw(t.a, t.m - t.n),
        [
          [pw(t.a, t.m + t.n), PLUS],
          [pw(1, t.m - t.n), "Ce sont les facteurs qui se simplifient, pas les bases."],
          [pw(t.a, t.m / t.n), `On ne divise pas les exposants : ${fact(t.n)} se simplifient sur ${t.m}.`],
        ],
        reste(t),
        alea,
      ),
  },
};

const G3: Gabarit<T> = {
  libelle: "Diviser avec plus de facteurs en bas",
  tirages: BAS,
  cle,
  couples,
  formats: { qcm: (t, alea) => qcm(`${expr(t)} = ?`, pw(t.a, t.m - t.n), faussesBas(t), reste(t), alea) },
};

const G4: Gabarit<T & { vrai: boolean }> = {
  libelle: "Juger un quotient de puissances",
  tirages: () => Q().flatMap((t) => [true, false].map((vrai) => ({ ...t, vrai }))),
  cle: (t) => `${cle(t)}${t.vrai ? "=" : "≠"}`,
  couples,
  formats: { vraiFaux: (t) => vraiFaux(expr(t), pw(t.a, t.vrai ? t.m - t.n : t.m + t.n), t.vrai, reste(t)) },
};

const G5: Gabarit<T> = {
  libelle: "Corriger un quotient de puissances",
  tirages: BAS,
  cle,
  couples,
  formats: {
    dialogue: (t, alea) => aideGribouille(expr(t), `${t.n} − ${t.m} = ${t.n - t.m}, donc ${pw(t.a, t.n - t.m)} !`, pw(t.a, t.m - t.n), faussesBas(t), reste(t), "Toujours celui du haut moins celui du bas. J'ai compris !", alea),
    ouverte: (t) => {
      const d = t.n - t.m;
      return ouverte(
        `Explique pourquoi ${expr(t)} est égal à ${pw(t.a, -d)}.`,
        [
          [`Tu parles de simplifier, ou de ${t.m} − ${t.n}`, `Parle de simplifier les facteurs, ou de ${t.m} − ${t.n}`, `simplif|soustra|${t.m} ?([−-]|moins) ?${t.n}`],
          [`Tu dis qu'il reste ${fact(d)} en bas`, "Dis ce qu'il reste en bas", "en bas|dessous|denominateur|1 ?/|1 sur|1 divise"],
          [`Tu conclus que l'exposant est ${MOINS}${d}`, "Conclus : que vaut l'exposant ?", `([−-]|moins) ?${d}(?!\\d)|negati`],
        ],
        `On simplifie ${fact(t.m)} en haut et en bas. Il reste ${fact(d)} en bas : 1/${pw(t.a, d)}, donc ${pw(t.a, -d)}.`,
        "(additionn|divis|multipli)\\w* (les|leurs) exposants",
      );
    },
  },
};

const G6: Gabarit<{ a: number; m: number }> = {
  libelle: "Diviser par la base",
  tirages: () => suite(2, 10).flatMap((a) => suite(3, 9).map((m) => ({ a, m }))),
  cle: ({ a, m }) => `${a}^${m}/${a}`,
  couples: ({ a, m }) => [cleDe(a, m - 1)],
  formats: {
    nombre: ({ a, m }) => saisie("Trouve l'exposant", [`${pw(a, m)} / ${a} = ${a}`, ""], m - 1, [[m, `Un facteur se simplifie : ${a} = ${pw(a, 1)}.`], [m + 1, "On divise : on enlève un facteur."]], `${m} − 1 = ${m - 1}.`, `${a} tout seul, c'est ${pw(a, 1)}.`, true),
  },
};

const G7: Gabarit<{ a: number; n: number }> = {
  libelle: "Diviser une puissance par elle-même",
  tirages: () => suite(2, 10).flatMap((a) => suite(2, 9).map((n) => ({ a, n }))),
  cle: ({ a, n }) => `${a}^${n}/${a}^${n}`,
  couples: ({ a }) => [cleDe(a, 0)],
  formats: {
    nombre: ({ a, n }) => saisie("Calcule", [`${pw(a, n)} / ${pw(a, n)} = `, ""], 1, [[0, "L'exposant est 0, mais le résultat est 1."], [a, "Tous les facteurs se simplifient."]], `${n} − ${n} = 0, et ${pw(a, 0)} = 1.`, "On divise un nombre par lui-même."),
  },
};

const G8: Gabarit<{ a: number; n: number; d: number }> = {
  libelle: "Trouver l'exposant manquant d'un quotient",
  tirages: () => suite(2, 10).flatMap((a) => suite(2, 5).flatMap((n) => suite(2, 5).filter((d) => n * d !== n + d).map((d) => ({ a, n, d })))),
  cle: ({ a, n, d }) => `${a}^?/${a}^${n}=${a}^${d}`,
  couples: ({ a, d }) => [cleDe(a, d)],
  formats: {
    nombre: ({ a, n, d }) => saisie("Trouve l'exposant manquant", [`${a}`, ` / ${pw(a, n)} = ${pw(a, d)}`], n + d, [[d, `C'est ce qui reste après avoir simplifié ${n} facteurs.`], [n * d, `Il en reste ${d} après en avoir enlevé ${n}.`]], `${n + d} − ${n} = ${d}.`, `On enlève ${n} facteurs, et il en reste ${d}.`, true),
  },
};

const G9: Gabarit<{ a: number; d: number }> = {
  libelle: "Trouver l'intrus parmi des quotients",
  tirages: () => suite(2, 9).flatMap((a) => suite(2, 4).map((d) => ({ a, d }))),
  cle: ({ a, d }) => cleDe(a, d),
  couples: ({ a, d }) => [cleDe(a, d)],
  formats: {
    qcm: ({ a, d }, alea) => {
      const egale = `Celle-ci vaut bien ${pw(a, d)}. Cherche celle qui vaut autre chose.`;
      // 4d ÷ 4 = d : l'intrus tend le piège de la division des exposants.
      return qcm("Trouve l'intrus", `${pw(a, 4 * d)} / ${pw(a, 4)}`, [[`${pw(a, d + 2)} / ${pw(a, 2)}`, egale], [`${pw(a, d + 1)} / ${a}`, egale], [pw(a, d), egale]], `${4 * d} − 4 = ${4 * d - 4} : celle-ci vaut ${pw(a, 4 * d - 4)}, les autres ${pw(a, d)}.`, alea, { tag: "L'intrus", grille: true });
    },
  },
};

const P1: Gabarit<T> = {
  libelle: "Problème : combien de fois plus ?",
  tirages: haut([2, 3]),
  cle,
  couples,
  formats: {
    qcm: (t, alea) =>
      qcm(
        `Le nombre de nénuphars est multiplié par ${t.a} chaque jour. Gribouille prend une photo au **jour ${t.n}**, puis au **jour ${t.m}**. Combien de fois plus de nénuphars y a-t-il sur la deuxième ?`,
        pw(t.a, t.m - t.n),
        [
          [pw(t.a, t.m + t.n), `Entre les deux photos, il y a ${t.m} − ${t.n} jours.`],
          [`${pw(t.a, t.m)} − ${pw(t.a, t.n)}`, "C'est combien de plus, pas combien de fois plus."],
        ],
        `${expr(t)} = ${pw(t.a, t.m - t.n)}.`,
        alea,
      ),
  },
};

export const GABARITS_N6 = { "N6-G1": G1, "N6-G2": G2, "N6-G3": G3, "N6-G4": G4, "N6-G5": G5, "N6-G6": G6, "N6-G7": G7, "N6-G8": G8, "N6-G9": G9, "N6-P1": P1 };
