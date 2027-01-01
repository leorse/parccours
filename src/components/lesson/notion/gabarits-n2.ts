import { melange, nb, ouverte, pieges, qcm } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N2, « les exposants 1 et 0 ». Tirages finis : chacun peut être vérifié.

const suite = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_, i) => de + i);
/** Écriture française : 0.5 → « 0,5 ». */
const fr = (v: number) => nb(v).replace(".", ",");
const pw = (a: number, n: number) => `${fr(a)}^{${n}}`;
const id = (a: number, n: number) => `${a}^${n}`;

const ZERO = "Un nombre non nul à la puissance 0 vaut 1.";

type A = { a: number };

const G1: Gabarit<A> = {
  libelle: "Calculer avec l'exposant 1",
  tirages: () => suite(2, 20).map((a) => ({ a })),
  cle: ({ a }) => id(a, 1),
  couples: ({ a }) => [id(a, 1)],
  formats: {
    qcm: ({ a }, alea) => qcm(`${pw(a, 1)} = ?`, fr(a), fausses1(a).map(([v, m]) => [fr(v), m]), explication1(a), alea, { grille: true }),
    nombre: ({ a }) => ({ k: "nombre", titre: "Calcule", phrase: [`${pw(a, 1)} = `, ""], attendu: a, pieges: pieges(a, fausses1(a)), explication: explication1(a), indice: "L'exposant compte les facteurs. Combien y en a-t-il ici ?" }),
  },
};

function fausses1(a: number): [number, string][] {
  return [
    [1, `1, c'est l'exposant. Le seul facteur est ${a}.`],
    [0, `Il y a bien un facteur : ${a}.`],
    [a + 1, "L'exposant ne s'ajoute pas à la base."],
  ];
}
const explication1 = (a: number) => `Un seul facteur : ${pw(a, 1)} = ${a}.`;

const G2: Gabarit<A> = {
  libelle: "Calculer avec l'exposant 0",
  tirages: () => [...suite(2, 20), 25, 50, 100, 1000, 0.5, 1.5, 2.5].map((a) => ({ a })),
  cle: ({ a }) => id(a, 0),
  couples: ({ a }) => [id(a, 0)],
  formats: {
    qcm: ({ a }, alea) => qcm(`${pw(a, 0)} = ?`, "1", fausses0(a).map(([v, m]) => [fr(v), m]), explication0(a), alea, { grille: true }),
    nombre: ({ a }) => ({ k: "nombre", titre: "Calcule", phrase: [`${pw(a, 0)} = `, ""], attendu: 1, pieges: pieges(1, fausses0(a)), explication: explication0(a), indice: `Pars de ${pw(a, 1)} = ${fr(a)}, puis divise par ${fr(a)}.` }),
    ouverte: ({ a }) =>
      ouverte(
        `Pourquoi ${pw(a, 0)} est-il égal à 1, et pas à 0 ?`,
        [
          [`Tu parles de diviser par ${fr(a)}, ou du nénuphar de départ`, `Parle de diviser par ${fr(a)}, ou du nénuphar de départ`, "divis|÷|nenuphar"],
          [`Tu pars de ${pw(a, 1)} = ${fr(a)}, ou du jour 0`, `Pars de ${pw(a, 1)} = ${fr(a)}, ou du jour 0`, `depart|debut|jour 0|0 jour|\\^ ?1|puissance 1|exposant 1|${fr(a)} ?(÷|/|:|divise)`],
          ["Tu conclus que le résultat est 1", "Conclus : le résultat est 1", "= ?1(?!\\d)|(donne|vaut|fait|reste|obtient|trouve) (egal a )?(1(?!\\d)|un\\b)"],
        ],
        `${pw(a, 1)} = ${fr(a)}. Pour passer à ${pw(a, 0)}, on divise par ${fr(a)} : ${fr(a)} ÷ ${fr(a)} = 1.`,
        "(=|vaut|donne|fait|est|obtient) ?(egal a )?(0(?![\\d.,])|zero)",
      ),
  },
};

function fausses0(a: number): [number, string][] {
  return [
    [0, `L'exposant est 0, mais pas le résultat : ${fr(a)} ÷ ${fr(a)} = 1.`],
    [a, `${fr(a)}, c'est ${pw(a, 1)}. Ici, l'exposant est 0.`],
  ];
}
const explication0 = (a: number) => `${pw(a, 0)} = 1. ${ZERO}`;

const G3: Gabarit<{ a: number; n: number }> = {
  libelle: "Retrouver un exposant 0, 1 ou 2",
  tirages: () => suite(2, 10).flatMap((a) => [0, 1, 2].map((n) => ({ a, n }))),
  cle: ({ a, n }) => id(a, n),
  couples: ({ a, n }) => [id(a, n)],
  formats: {
    nombre: ({ a, n }) => ({
      k: "nombre",
      titre: "Trouve l'exposant",
      phrase: [String(a), ` = ${a ** n}`],
      exposant: true,
      attendu: n,
      pieges: pieges(n, [0, 1, 2].map((x) => [x, `Avec ${x}, on obtient ${a ** x}.`])),
      explication: `${pw(a, n)} = ${a ** n}.`,
      indice: `Descends les marches : ${pw(a, 2)} = ${a ** 2}, puis divise par ${a} à chaque marche.`,
    }),
  },
};

const G4: Gabarit<{ a: number; n: 0 | 1; vrai: boolean }> = {
  libelle: "Juger une égalité avec l'exposant 1 ou 0",
  tirages: () => suite(2, 12).flatMap((a) => ([0, 1] as const).flatMap((n) => [true, false].map((vrai) => ({ a, n, vrai })))),
  cle: ({ a, n, vrai }) => `${id(a, n)}${vrai ? "=" : "≠"}`,
  couples: ({ a, n }) => [id(a, n)],
  formats: {
    vraiFaux: ({ a, n, vrai }) => {
      const pourquoi = n === 0 ? ZERO : `Un seul facteur : le résultat est ${a}.`;
      // Les égalités fausses : a^0 = 0 et a^1 = 1.
      const droite = vrai ? a ** n : n;
      return {
        k: "qcm",
        tag: "Vrai ou faux",
        enonce: "Cette égalité est-elle vraie ?",
        contexte: `${pw(a, n)} = ${droite}`,
        options: [
          { texte: "Vrai", pourquoi },
          { texte: "Faux", pourquoi },
        ],
        bonne: vrai ? 0 : 1,
        explication: vrai ? `Oui ! ${pourquoi}` : `${pw(a, n)} = ${a ** n}, et non ${droite}.`,
      };
    },
  },
};

const G5: Gabarit<{ a: number; zeros: number[] }> = {
  libelle: "Trouver l'intrus parmi les exposants 1 et 0",
  tirages: () =>
    suite(2, 12).flatMap((a) =>
      suite(2, 12).flatMap((b) =>
        suite(b + 1, 12).flatMap((c) =>
          suite(c + 1, 12)
            .filter((d) => ![b, c, d].includes(a))
            .map((d) => ({ a, zeros: [b, c, d] })),
        ),
      ),
    ),
  cle: ({ a, zeros }) => `${a}/${zeros.join(",")}`,
  couples: ({ a, zeros }) => [id(a, 1), ...zeros.map((z) => id(z, 0))],
  formats: {
    qcm: ({ a, zeros }, alea) =>
      qcm(
        "Trouve l'intrus",
        pw(a, 1),
        zeros.map((z) => [pw(z, 0), "Celle-ci vaut 1, comme deux autres. Cherche celle qui vaut autre chose."]),
        `${pw(a, 1)} = ${a}, alors que les trois autres valent 1.`,
        alea,
        { tag: "L'intrus", grille: true },
      ),
  },
};

const G6: Gabarit<A> = {
  libelle: "Descendre les exposants jusqu'à 0",
  tirages: () => suite(2, 10).map((a) => ({ a })),
  cle: ({ a }) => String(a),
  couples: ({ a }) => [id(a, 2), id(a, 1), id(a, 0)],
  formats: {
    trous: ({ a }, alea) => ({
      k: "trous",
      titre: "Descends les marches",
      phrase: [`${pw(a, 2)} = ${a ** 2}, puis ${pw(a, 1)} = `, `, puis ${pw(a, 0)} = `, ""],
      mots: melange([String(a), "1", "0"], alea),
      attendus: [String(a), "1"],
      pieges: { "0": `On divise par ${a} à chaque marche : on n'arrive jamais à 0.` },
      explication: `${a ** 2} ÷ ${a} = ${a}, puis ${a} ÷ ${a} = 1.`,
      indice: `Quand l'exposant perd 1, on divise par ${a}.`,
    }),
  },
};

const G7: Gabarit<{ a: number; dit: number }> = {
  libelle: "Corriger une erreur avec l'exposant 0",
  tirages: () => suite(2, 20).flatMap((a) => [0, a].map((dit) => ({ a, dit }))),
  cle: ({ a, dit }) => `${id(a, 0)}=${dit}`,
  couples: ({ a }) => [id(a, 0)],
  formats: {
    dialogue: ({ a, dit }, alea) => {
      const options = melange(
        [
          { texte: "1", ko: "" },
          { texte: "0", ko: `Zéro facteur ne veut pas dire résultat zéro : ${a} ÷ ${a} = 1.` },
          { texte: String(a), ko: `${a}, c'est ${pw(a, 1)}. Ici, l'exposant est 0.` },
        ],
        alea,
      );
      return {
        k: "dialogue",
        interactif: true,
        titre: "Aide Gribouille",
        repliques: [
          { qui: "prof", texte: `Gribouille, combien vaut ${pw(a, 0)} ?` },
          { qui: "gribouille", texte: dit === 0 ? `Zéro facteur, donc ${pw(a, 0)} = 0 !` : `L'exposant 0 ne change rien, donc ${pw(a, 0)} = ${a} !` },
          {
            qui: "question",
            texte: `Aide Gribouille : combien vaut ${pw(a, 0)} ?`,
            options: options.map((o) => o.texte),
            bonne: options.findIndex((o) => !o.ko),
            ok: `Oui ! ${ZERO}`,
            ko: ZERO,
            kos: options.map((o) => o.ko),
          },
          { qui: "gribouille", texte: `${a} ÷ ${a} = 1. Merci, j'ai compris !`, humeur: "contente" },
        ],
      };
    },
  },
};

/** a^0, b^1 et c^2 : la plus grande base donne le plus petit résultat. */
const G8: Gabarit<{ a: number; b: number; c: number }> = {
  libelle: "Ranger des puissances d'exposant 0, 1 et 2",
  tirages: () =>
    suite(2, 12).flatMap((a) =>
      suite(2, 12).flatMap((b) =>
        suite(2, 5)
          .filter((c) => a > b && a > c && b !== c && b !== c * c)
          .map((c) => ({ a, b, c })),
      ),
    ),
  cle: ({ a, b, c }) => `${a},${b},${c}`,
  couples: ({ a, b, c }) => [id(a, 0), id(b, 1), id(c, 2)],
  formats: {
    ordre: ({ a, b, c }, alea) => {
      const l = [
        { a, n: 0 },
        { a: b, n: 1 },
        { a: c, n: 2 },
      ].map((p) => ({ id: id(p.a, p.n), texte: pw(p.a, p.n), v: p.a ** p.n }));
      const tries = [...l].sort((x, y) => x.v - y.v);
      return {
        k: "ordre",
        titre: "Range dans l'ordre croissant",
        invite: "Touche une puissance…",
        items: melange(l, alea).map((p) => ({ id: p.id, texte: p.texte, date: `= ${p.v}` })),
        ordre: tries.map((p) => p.id),
        explication: `${tries.map((p) => p.v).join(" < ")}.`,
        indice: "Calcule chaque puissance. La plus grande base ne donne pas toujours le plus grand résultat.",
      };
    },
  },
};

const apres = (jour: number) => (jour === 0 ? "au départ" : `après ${jour} jour${jour > 1 ? "s" : ""}`);

const P1: Gabarit<{ a: number; jour: number }> = {
  libelle: "Problème : choisir l'exposant 0 ou 1",
  tirages: () => suite(2, 10).flatMap((a) => [0, 1].map((jour) => ({ a, jour }))),
  cle: ({ a, jour }) => id(a, jour),
  couples: ({ a, jour }) => [id(a, jour)],
  formats: {
    qcm: ({ a, jour }, alea) =>
      qcm(
        `Il y a 1 nénuphar au départ. Chaque jour, leur nombre est multiplié par ${a}. Quelle puissance donne leur nombre **${apres(jour)}** ?`,
        pw(a, jour),
        [0, 1, 2].filter((x) => x !== jour).map((x) => [pw(a, x), `Celle-ci donne le nombre de nénuphars ${apres(x)}.`]),
        jour === 0 ? `Au départ, 0 jour est passé : ${pw(a, 0)} = 1 nénuphar.` : `Après 1 jour, on a multiplié une seule fois par ${a} : ${pw(a, 1)} = ${a} nénuphars.`,
        alea,
      ),
  },
};

export const GABARITS_N2 = { "N2-G1": G1, "N2-G2": G2, "N2-G3": G3, "N2-G4": G4, "N2-G5": G5, "N2-G6": G6, "N2-G7": G7, "N2-G8": G8, "N2-P1": P1 };
