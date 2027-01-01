import { MOINS, aideGribouille, cleDe, melange, nb, ouverte, pw, rang, qcm, saisie, suite, vraiFaux } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N4, « les puissances de 10 en écriture décimale ».
// Une seule base : les tirages sont peu nombreux, une puissance peut revenir dans un même essai.

type N = { n: number };
const entre = (a: number, b: number) => () => suite(a, b).map((n) => ({ n }));
/** 10^−n en écriture décimale. */
const dec = (n: number) => (n === 0 ? "1" : `0,${"0".repeat(n - 1)}1`);
const grand = (n: number) => nb(10 ** n);
const positif = { cle: ({ n }: N) => cleDe(10, n), couples: ({ n }: N) => [cleDe(10, n)] };
const negatif = { cle: ({ n }: N) => cleDe(10, -n), couples: ({ n }: N) => [cleDe(10, -n)] };

const SIGNE = "Un exposant négatif ne rend pas le résultat négatif.";
const regle = (n: number) => `Dans ${pw(10, -n)}, le 1 est au ${rang(n)} rang après la virgule : ${dec(n)}.`;
const faussesDec = (n: number): [string, string][] => [
  [dec(n + 1), `Ici le 1 est au ${rang(n + 1)} rang. Il doit être au ${rang(n)}.`],
  [dec(n - 1), n === 1 ? "1, c'est 10^0." : `Ici le 1 est au ${rang(n - 1)} rang. Il doit être au ${rang(n)}.`],
];

const G1: Gabarit<N> = {
  libelle: "Calculer une puissance de 10",
  tirages: entre(2, 6), // au-delà, la case de réponse est trop courte
  ...positif,
  formats: {
    nombre: ({ n }) =>
      saisie("Calcule", [`${pw(10, n)} = `, ""], 10 ** n, [[10 * n, "On ne multiplie pas par l'exposant."], [10 ** (n - 1), `Il manque un zéro : il en faut ${n}.`], [10 ** (n + 1), `Il y a un zéro de trop : il en faut ${n}.`]], `${pw(10, n)} s'écrit 1 suivi de ${n} zéros : ${grand(n)}.`, "L'exposant donne le nombre de zéros."),
  },
};

const G2: Gabarit<N> = {
  libelle: "Écrire une puissance de 10 négative en décimal",
  tirages: entre(1, 7),
  ...negatif,
  formats: {
    qcm: ({ n }, alea) => qcm(`${pw(10, -n)} = ?`, dec(n), [...faussesDec(n), [`${MOINS}${grand(n)}`, SIGNE]], regle(n), alea, { grille: true }),
    ouverte: ({ n }) =>
      ouverte(
        `Explique comment écrire ${pw(10, -n)} en nombre décimal.`,
        [
          ["Tu parles du rang après la virgule, ou de diviser", "Parle du rang du 1 après la virgule", "rang|virgule|divis|1 ?[/÷:]"],
          [`Tu utilises le nombre ${n}`, `Utilise le nombre ${n}, donné par l'exposant`, `${n}|${["", "premier", "deux", "trois", "quatr", "cinq", "six", "sept"][n]}`],
          [`Tu donnes ${dec(n)}`, `Donne le résultat : ${dec(n)}`, `${dec(n).replace(",", "[.,]")}(?!\\d)`],
        ],
        `L'exposant est ${MOINS}${n}, donc le 1 est au ${rang(n)} rang après la virgule : ${dec(n)}.`,
        `[−-] ?(${10 ** n}|${10 * n})(?!\\d)|resultat (est )?negati`,
      ),
  },
};

const G3: Gabarit<N> = {
  libelle: "Trouver l'exposant d'un nombre décimal",
  tirages: entre(2, 7),
  ...negatif,
  formats: {
    qcm: ({ n }, alea) =>
      qcm(
        `${dec(n)} = 10 puissance ?`,
        `${MOINS}${n}`,
        [
          [String(n), "Ce nombre est plus petit que 1 : l'exposant est négatif."],
          [`${MOINS}${n - 1}`, `Compte aussi le 1 : il y a ${n} chiffres après la virgule.`],
        ],
        regle(n),
        alea,
        { grille: true },
      ),
  },
};

const G4: Gabarit<N> = {
  libelle: "Trouver l'exposant d'un grand nombre",
  tirages: entre(2, 9),
  ...positif,
  formats: {
    nombre: ({ n }) => saisie("Trouve l'exposant", [`${grand(n)} = 10`, ""], n, [[n + 1, "Compte seulement les zéros, pas le 1."], [n - 1, "Il manque un zéro dans ton compte."]], `Il y a ${n} zéros : c'est ${pw(10, n)}.`, "Compte les zéros.", true),
  },
};

const G5: Gabarit<N & { cas: "vrai" | "oppose" | "trop" }> = {
  libelle: "Juger une écriture décimale",
  tirages: () => suite(1, 6).flatMap((n) => (["vrai", "oppose", "trop"] as const).map((cas) => ({ n, cas }))),
  cle: ({ n, cas }) => `${cleDe(10, -n)}/${cas}`,
  couples: negatif.couples,
  formats: {
    vraiFaux: ({ n, cas }) => vraiFaux(pw(10, -n), cas === "vrai" ? dec(n) : cas === "trop" ? dec(n + 1) : `${MOINS}${grand(n)}`, cas === "vrai", regle(n)),
  },
};

const G6: Gabarit<N> = {
  libelle: "Trouver l'intrus parmi les puissances de 10",
  tirages: entre(1, 6),
  ...negatif,
  formats: {
    qcm: ({ n }, alea) => {
      const egale = `Celle-ci vaut bien ${dec(n)}. Cherche celle qui vaut autre chose.`;
      return qcm("Trouve l'intrus", `${MOINS}${grand(n)}`, [[pw(10, -n), egale], [`1/${grand(n)}`, egale], [dec(n), egale]], `${MOINS}${grand(n)} est négatif, alors que les trois autres valent ${dec(n)}.`, alea, { tag: "L'intrus", grille: true });
    },
  },
};

const G7: Gabarit<N> = {
  libelle: "Passer de 10 puissance n à l'écriture décimale",
  tirages: entre(1, 6),
  cle: ({ n }) => String(n),
  couples: ({ n }) => [cleDe(10, n), cleDe(10, -n)],
  formats: {
    trous: ({ n }, alea) => {
      const sens = "Exposant positif : grand nombre. Exposant négatif : petit nombre.";
      return {
        k: "trous",
        titre: "Complète les deux écritures",
        phrase: [`${pw(10, n)} = `, ` et ${pw(10, -n)} = `, ""],
        mots: melange([grand(n), dec(n), `${MOINS}${grand(n)}`], alea),
        attendus: [grand(n), dec(n)],
        pieges: { [`${MOINS}${grand(n)}`]: "Aucun des deux n'est négatif.", [grand(n)]: sens, [dec(n)]: sens },
        explication: `${pw(10, n)} = ${grand(n)} et ${pw(10, -n)} = ${dec(n)}.`,
        indice: sens,
      };
    },
  },
};

const G8: Gabarit<N & { dit: "oppose" | "produit" }> = {
  libelle: "Corriger une erreur sur une puissance de 10",
  tirages: () => suite(2, 6).flatMap((n) => (["oppose", "produit"] as const).map((dit) => ({ n, dit }))),
  cle: ({ n, dit }) => `${cleDe(10, -n)}/${dit}`,
  couples: negatif.couples,
  formats: {
    dialogue: ({ n, dit }, alea) => {
      const positif = `${pw(10, -n)}, c'est 1 divisé par ${pw(10, n)} : un nombre positif.`;
      const [a, b] = [`${MOINS}${grand(n)}`, `${MOINS}${10 * n}`];
      return aideGribouille(pw(10, -n), dit === "oppose" ? `${pw(10, n)} = ${grand(n)}, donc ${pw(10, -n)} = ${a} !` : `10 fois ${MOINS}${n}, donc ${pw(10, -n)} = ${b} !`, dec(n), [[a, positif], [b, positif]], regle(n), "C'est tout petit, mais pas négatif. J'ai compris !", alea);
    },
  },
};

const QUATRE = suite(0, 511)
  .map((m) => suite(-4, 4).filter((_, i) => (m >> i) & 1))
  .filter((l) => l.length === 4);

const G9: Gabarit<{ l: number[] }> = {
  libelle: "Ranger des puissances de 10",
  tirages: () => QUATRE.map((l) => ({ l })),
  cle: ({ l }) => l.join(","),
  couples: () => [],
  formats: {
    ordre: ({ l }, alea) => {
      const v = (e: number) => (e < 0 ? dec(-e) : grand(e));
      return {
        k: "ordre",
        titre: "Range dans l'ordre croissant",
        invite: "Touche une puissance…",
        items: melange(l, alea).map((e) => ({ id: cleDe(10, e), texte: pw(10, e), date: `= ${v(e)}` })),
        ordre: l.map((e) => cleDe(10, e)),
        explication: `${l.map(v).join(" < ")}.`,
        indice: "Plus l'exposant est petit, plus le nombre est petit.",
      };
    },
  },
};

const P1: Gabarit<N> = {
  libelle: "Problème : la loupe",
  tirages: entre(2, 6),
  ...negatif,
  formats: {
    qcm: ({ n }, alea) =>
      qcm(
        `À chaque cran, la loupe de Rainette montre une longueur 10 fois plus petite. On part de 1 mètre. Quelle longueur observe-t-on après **${n} crans** ?`,
        `${dec(n)} m`,
        [n + 1, n - 1].map((x) => [`${dec(x)} m`, `Compte les crans : il y en a ${n}, pas ${x}.`]),
        `On divise ${n} fois par 10 : ${pw(10, -n)} = ${dec(n)}.`,
        alea,
        { grille: true },
      ),
  },
};

export const GABARITS_N4 = { "N4-G1": G1, "N4-G2": G2, "N4-G3": G3, "N4-G4": G4, "N4-G5": G5, "N4-G6": G6, "N4-G7": G7, "N4-G8": G8, "N4-G9": G9, "N4-P1": P1 };
