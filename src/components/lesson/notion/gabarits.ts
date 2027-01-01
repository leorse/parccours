import type { Etape } from "../types";
import { GABARITS_N2 } from "./gabarits-n2";
import { GABARITS_N3 } from "./gabarits-n3";
import { GABARITS_N4 } from "./gabarits-n4";
import { GABARITS_N5 } from "./gabarits-n5";
import { GABARITS_N6 } from "./gabarits-n6";
import { GABARITS_N7 } from "./gabarits-n7";
import { GABARITS_N8 } from "./gabarits-n8";
import { GABARITS_EXAMEN } from "./gabarits-examen";
import { C, calcule, E, grille, melange, nb, pieges, qcm, type P } from "./outils";
import type { Gabarit, GabaritId } from "./types";

// Gabarits de la notion N1, « le sens de a^n ». Tirages finis : chacun peut être vérifié.

const pw = ({ a, n }: P) => `${a}^{${n}}`;
const produit = (a: number, n: number) => Array(n).fill(a).join(" × ");
const val = ({ a, n }: P) => a ** n;
const id = ({ a, n }: P) => `${a}^${n}`;

const MULTIPLIE = "L'exposant compte les facteurs, on ne multiplie pas par lui.";
const ECHANGE = "Tu as échangé la base et l'exposant.";
const REPETE = "Une puissance est une multiplication répétée, pas une addition.";

function nombreDe(p: P, titre: string, phrase: [string, string], contexte?: string): Etape {
  const { a, n } = p;
  return {
    k: "nombre",
    titre,
    contexte,
    phrase,
    attendu: val(p),
    pieges: pieges(val(p), [
      [a * n, MULTIPLIE],
      [a + n, REPETE],
    ]),
    explication: `${pw(p)} = ${produit(a, n)} = ${nb(val(p))}.`,
    indice: `Écris d'abord les ${n} facteurs égaux à ${a}, puis multiplie de gauche à droite.`,
  };
}

const G1: Gabarit<P> = {
  libelle: "Écrire une puissance en produit",
  tirages: E,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    qcm: (p, alea) =>
      qcm(
        `Quelle écriture est égale à ${pw(p)} ?`,
        produit(p.a, p.n),
        [
          [produit(p.n, p.a), ECHANGE],
          [`${p.a} × ${p.n}`, MULTIPLIE],
          [`${p.a} + ${p.n}`, REPETE],
        ],
        `${pw(p)}, c'est ${p.n} facteurs égaux à ${p.a}.`,
        alea,
      ),
    ouverte: (p) => ({
      k: "ouverte",
      question: `Explique avec tes mots ce que veut dire ${pw(p)}.`,
      criteres: [
        { ok: "Tu parles de multiplication", manque: "Parle de multiplication", re: "multipli|produit|fois|×|\\d ?[x*] ?\\d" },
        { ok: `Tu dis que ${p.a} est répété`, manque: `Dis que ${p.a} est répété`, re: `repet|facteurs? egaux|lui[- ]meme|${p.a} ?(x|×|\\*|fois) ?${p.a}` },
        { ok: `Tu indiques ${p.n} facteurs`, manque: `Indique qu'il y a ${p.n} facteurs`, re: `${p.n} (facteurs|fois)|${["", "", "deux", "trois", "quatre", "cinq"][p.n]} (facteurs|fois)|${Array(p.n).fill(p.a).join(" ?(x|×|\\*) ?")}` },
      ],
      suggestion: `${pw(p)}, c'est ${produit(p.a, p.n)} : ${p.n} facteurs égaux à ${p.a}.`,
      erreur: `${p.a} ?(\\+|plus) ?${p.a}|addition|${calcule(p.a, "x|×|\\*|fois", p.n)}`,
    }),
  },
};

const G2: Gabarit<P> = {
  libelle: "Écrire un produit sous forme de puissance",
  tirages: E,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    qcm: (p, alea) =>
      qcm(
        `${produit(p.a, p.n)} = ?`,
        pw(p),
        [
          [pw({ a: p.n, n: p.a }), ECHANGE],
          [`${p.a} × ${p.n}`, MULTIPLIE],
        ],
        `Il y a ${p.n} facteurs égaux à ${p.a} : c'est ${pw(p)}.`,
        alea,
      ),
    trous: ({ a, n }, alea) => ({
      k: "trous",
      titre: "Écris ce produit avec une puissance",
      phrase: [`${produit(a, n)} = `, " ", ""],
      mots: melange([String(a), String(n), String(a * n)], alea),
      attendus: [String(a), String(n)],
      exposants: [1],
      pieges: { [a * n]: `${a * n}, c'est ${a} × ${n}. Ici on compte les ${a}.` },
      explication: `${a} est répété ${n} fois : ${a}^{${n}}.`,
      indice: "En bas, le nombre répété. En haut, le nombre de facteurs.",
    }),
  },
};

const G3: Gabarit<P> = {
  libelle: "Nommer la base et l'exposant",
  tirages: E,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    trous: (p, alea) => ({
      k: "trous",
      titre: "Base ou exposant ?",
      phrase: [`${pw(p)} a pour base `, " et pour exposant ", ""],
      mots: melange([String(p.a), String(p.n), String(p.a * p.n)], alea),
      attendus: [String(p.a), String(p.n)],
      pieges: {
        [p.a]: `${p.a} est le nombre répété : c'est la base.`,
        [p.n]: `${p.n} compte les facteurs : c'est l'exposant.`,
        [p.a * p.n]: `${p.a * p.n} n'apparaît pas dans ${pw(p)}.`,
      },
      explication: `La base ${p.a} est le nombre répété, l'exposant ${p.n} compte les facteurs.`,
      indice: "La base est en bas, l'exposant en haut à droite.",
    }),
  },
};

const G4: Gabarit<P> = {
  libelle: "Dire « au carré » et « au cube »",
  tirages: () => grille(2, 12, 2, 3),
  cle: id,
  couples: (p) => [id(p)],
  exposant: (p) => p.n,
  formats: {
    saisie: (p) => {
      const [mot, autre] = p.n === 2 ? ["carré", "cube"] : ["cube", "carré"];
      return {
        k: "saisie",
        contexte: `Comment lire ${pw(p)} ?`,
        phrase: [`« ${p.a} au `, " »"],
        attendu: mot,
        confusions: { [autre]: `« Au ${autre} », c'est l'exposant ${p.n === 2 ? 3 : 2}. Ici l'exposant est ${p.n}.` },
        explication: `${pw(p)} se lit « ${p.a} au ${mot} ».`,
      };
    },
  },
};

const G5: Gabarit<P> = {
  libelle: "Repérer une écriture fausse",
  tirages: E,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    vraiFaux: (p, alea) => {
      const vrai = alea() < 0.5;
      const droite = vrai ? produit(p.a, p.n) : `${p.a} × ${p.n}`;
      return {
        k: "qcm",
        tag: "Vrai ou faux",
        enonce: "Cette égalité est-elle vraie ?",
        phrase: undefined,
        contexte: `${pw(p)} = ${droite}`,
        options: [
          { texte: "Vrai", pourquoi: MULTIPLIE },
          { texte: "Faux", pourquoi: `Compte bien : il y a ${p.n} facteurs égaux à ${p.a}.` },
        ],
        bonne: vrai ? 0 : 1,
        explication: vrai ? `Oui : ${p.n} facteurs égaux à ${p.a}.` : `${pw(p)} = ${produit(p.a, p.n)}, et non ${droite}.`,
      };
    },
    dialogue: (p, alea) => {
      const options = melange(
        [
          { texte: pw(p), ko: "" },
          { texte: pw({ a: p.n, n: p.a }), ko: `${ECHANGE} C'est ${p.a} qui est répété.` },
          { texte: `${p.a} × ${p.n}`, ko: MULTIPLIE },
        ],
        alea,
      );
      return {
        k: "dialogue",
        interactif: true,
        titre: "Aide Gribouille",
        repliques: [
          { qui: "gribouille", texte: `Rainette, j'ai écrit : ${produit(p.a, p.n)} = ${pw({ a: p.n, n: p.a })}. C'est bon ?` },
          {
            qui: "question",
            texte: "Quelle est la bonne écriture ?",
            options: options.map((o) => o.texte),
            bonne: options.findIndex((o) => !o.ko),
            ok: `Oui ! ${p.n} facteurs égaux à ${p.a}.`,
            ko: "Compte les facteurs.",
            kos: options.map((o) => o.ko),
          },
          { qui: "gribouille", texte: "Merci ! La base, c'est le nombre que je répète.", humeur: "contente" },
        ],
      };
    },
  },
};

const G6: Gabarit<P> = {
  libelle: "Trouver l'écriture qui ne convient pas",
  tirages: C,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    qcm: (p, alea) => {
      const egale = `Celle-ci vaut bien ${nb(val(p))}. Cherche celle qui vaut autre chose.`;
      return qcm(
        "Trouve l'intrus",
        `${p.a} × ${p.n}`,
        [
          [pw(p), egale],
          [produit(p.a, p.n), egale],
          [nb(val(p)), egale],
        ],
        `${p.a} × ${p.n} = ${p.a * p.n}, alors que les trois autres valent ${nb(val(p))}.`,
        alea,
        { tag: "L'intrus" },
      );
    },
  },
};

const G7: Gabarit<P> = {
  libelle: "Calculer une puissance",
  tirages: C,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    qcm: (p, alea) =>
      qcm(
        `${pw(p)} = ?`,
        nb(val(p)),
        [
          [nb(p.a * p.n), MULTIPLIE],
          [nb(p.a + p.n), REPETE],
        ],
        `${pw(p)} = ${produit(p.a, p.n)} = ${nb(val(p))}.`,
        alea,
        { grille: true },
      ),
    nombre: (p) => nombreDe(p, "Calcule", [`${pw(p)} = `, ""]),
  },
};

const G8: Gabarit<P> = {
  libelle: "Retrouver un exposant",
  tirages: C,
  cle: id,
  couples: (p) => [id(p)],
  formats: {
    nombre: (p) => ({
      k: "nombre",
      titre: "Trouve l'exposant",
      phrase: [String(p.a), ` = ${nb(val(p))}`],
      exposant: true,
      attendu: p.n,
      pieges: pieges(p.n, [
        [p.n - 1, p.n === 2 ? `Un seul facteur ${p.a} donne ${p.a} : il en manque un.` : `Avec ${p.n - 1}, on obtient ${nb(p.a ** (p.n - 1))} : il manque un facteur.`],
        [p.n + 1, `Avec ${p.n + 1}, on obtient ${nb(p.a ** (p.n + 1))} : il y a un facteur de trop.`],
      ]),
      explication: `${produit(p.a, p.n)} = ${nb(val(p))} : ${p.n} facteurs.`,
      indice: `Multiplie ${p.a} par lui-même jusqu'à ${nb(val(p))}, en comptant les facteurs.`,
    }),
  },
};

const G9: Gabarit<P> = {
  libelle: "Retrouver une base",
  tirages: () => C().filter((p) => p.n <= 3),
  cle: id,
  couples: (p) => [id(p)],
  exposant: (p) => p.n,
  formats: {
    nombre: (p) => ({
      k: "nombre",
      titre: "Trouve la base",
      phrase: ["", `^${p.n} = ${nb(val(p))}`],
      attendu: p.a,
      pieges: pieges(p.a, [
        [p.a - 1, `${pw({ a: p.a - 1, n: p.n })} = ${nb((p.a - 1) ** p.n)} : c'est un peu trop petit.`],
        [p.a + 1, `${pw({ a: p.a + 1, n: p.n })} = ${nb((p.a + 1) ** p.n)} : c'est un peu trop grand.`],
      ]),
      explication: `${pw(p)} = ${produit(p.a, p.n)} = ${nb(val(p))}.`,
      indice: `Cherche un nombre qui, répété ${p.n} fois dans une multiplication, donne ${nb(val(p))}.`,
    }),
  },
};

/** Paires (a, n) dont a^n et n^a sont différents. */
type Paire = { a: number; n: number };
const paires = (): Paire[] => [{ a: 2, n: 3 }, ...[5, 6, 7, 8, 9].map((n) => ({ a: 2, n })), ...[4, 5, 6].map((n) => ({ a: 3, n }))];

function comparaison({ a, n }: Paire) {
  const x = { a, n };
  const y = { a: n, n: a };
  const [grand, petit] = val(x) > val(y) ? [x, y] : [y, x];
  return { x, y, grand, petit, texte: `${pw(grand)} = ${nb(val(grand))} et ${pw(petit)} = ${nb(val(petit))}.` };
}

function questionComparaison(t: Paire) {
  const { x, y, texte } = comparaison(t);
  return {
    question: `Pourquoi ${pw(x)} et ${pw(y)} sont-ils différents ?`,
    criteres: [
      { ok: "Tu parles de multiplications", manque: "Parle des multiplications", re: "multipli|produit|fois|×|facteur|\\d ?[x*] ?\\d" },
      { ok: "Tu dis que le nombre répété ou le nombre de facteurs change", manque: "Dis ce qui change : le nombre répété et le nombre de facteurs", re: "repet|facteur|base|exposant" },
      { ok: "Tu compares les deux résultats", manque: `Compare les résultats : ${nb(val(x))} et ${nb(val(y))}`, re: `${val(x)}(.|\\n)*${val(y)}|${val(y)}(.|\\n)*${val(x)}|plus (grand|petit)` },
    ],
    suggestion: `${pw(x)} = ${produit(x.a, x.n)} = ${nb(val(x))}, alors que ${pw(y)} = ${produit(y.a, y.n)} = ${nb(val(y))}.`,
    texte,
  };
}

const G10: Gabarit<Paire> = {
  libelle: "Comparer deux puissances",
  tirages: paires,
  cle: id,
  couples: ({ a, n }) => [`${a}^${n}`, `${n}^${a}`],
  formats: {
    qcm: (t, alea) => {
      const c = comparaison(t);
      return qcm(
        "Lequel est le plus grand ?",
        pw(c.grand),
        [
          [pw(c.petit), `Calcule les deux : ${c.texte}`],
          ["Ils sont égaux", `Base et exposant ne s'échangent pas : ${c.texte}`],
        ],
        c.texte,
        alea,
      );
    },
    monologue: (t) => {
      const { question, criteres, suggestion } = questionComparaison(t);
      return {
        k: "monologue",
        bulles: ["Attention : échanger la base et l'exposant change presque toujours le résultat.", "Pour comparer, on écrit les multiplications, puis on calcule."],
        suite: { question, criteres, suggestion },
      };
    },
  },
};

type Quatre = { l: P[] };
let quatreCache: Quatre[] | null = null;

function quatre() {
  if (quatreCache) return quatreCache;
  const c = C();
  const out: Quatre[] = [];
  for (let i = 0; i < c.length; i++)
    for (let j = i + 1; j < c.length; j++)
      for (let k = j + 1; k < c.length; k++)
        for (let l = k + 1; l < c.length; l++) {
          const q = [c[i], c[j], c[k], c[l]];
          if (new Set(q.map(val)).size === 4) out.push({ l: q });
        }
  return (quatreCache = out);
}

const G11: Gabarit<Quatre> = {
  libelle: "Ranger des puissances",
  tirages: quatre,
  cle: (t) => t.l.map(id).join(","),
  couples: (t) => t.l.map(id),
  formats: {
    ordre: ({ l }, alea) => {
      const tries = [...l].sort((x, y) => val(x) - val(y));
      return {
        k: "ordre",
        titre: "Range dans l'ordre croissant",
        invite: "Touche une puissance…",
        items: melange(l, alea).map((p) => ({ id: id(p), texte: pw(p), date: `= ${nb(val(p))}` })),
        ordre: tries.map(id),
        explication: tries.map((p) => nb(val(p))).join(" < ") + ".",
        indice: "Calcule chaque puissance, puis range les résultats du plus petit au plus grand.",
      };
    },
  },
};

const G12: Gabarit<P> = {
  libelle: "Calculer un carré ou un cube",
  tirages: () => grille(2, 12, 2, 3, (p) => val(p) <= 1000 && !(p.a === 2 && p.n === 2)),
  cle: id,
  couples: (p) => [id(p)],
  exposant: (p) => p.n,
  formats: {
    nombre: (p) => nombreDe(p, "Calcule", [`${p.a} au ${p.n === 2 ? "carré" : "cube"} = `, ""]),
  },
};

/* ------------------------------------------------------------------ */
/* Problèmes                                                           */
/* ------------------------------------------------------------------ */

type Cas = { enonce: string; unite: string; dessin: Extract<Etape, { k: "probleme" }>["dessin"]; pieges: [number, string][] };

function probleme(libelle: string, tirages: () => P[], titre: string, cas: (p: P) => Cas): Gabarit<P> {
  return {
    libelle,
    tirages,
    cle: id,
    couples: (p) => [id(p)],
    formats: {
      probleme: (p) => {
        const c = cas(p);
        return {
          k: "probleme",
          titre,
          enonce: c.enonce,
          unite: c.unite,
          base: p.a,
          exposant: p.n,
          dessin: c.dessin,
          pieges: pieges(val(p), c.pieges),
          explication: `${pw(p)} = ${produit(p.a, p.n)} = ${nb(val(p))} ${c.unite}.`,
        };
      },
    },
  };
}

const P1 = probleme("Problème : des quantités qui se multiplient", () => grille(2, 3, 3, 6), "Les nénuphars", ({ a, n }) => ({
  enonce: `Il y a **1 nénuphar** au départ. Leur nombre **${a === 2 ? "double" : "triple"}** chaque jour. Combien y en a-t-il après **${n} jours** ?`,
  unite: "nénuphars",
  dessin: { k: "nenuphars", facteur: a, jours: 2 },
  pieges: [[a * n, `Chaque jour on multiplie par ${a} : on n'ajoute pas ${a} nénuphars.`]],
}));

const P2 = probleme(
  "Problème : un secret qui se répand",
  () => grille(2, 5, 2, 5, (p) => val(p) <= 1000 && !(p.a === 2 && p.n === 2)),
  "Le secret",
  ({ a, n }) => ({
    enonce: `Rainette dit un secret à **${a} amis**. Chacun le répète à ${a} nouveaux amis, et ainsi de suite. Combien d'amis l'apprennent au **${n}^{e} tour** ?`,
    unite: "amis",
    dessin: { k: "arbre", branches: a, tours: n },
    pieges: [
      [a * n, `À chaque tour, le nombre est multiplié par ${a}.`],
      [Array.from({ length: n }, (_, i) => a ** (i + 1)).reduce((s, v) => s + v, 0), `Là, tu as compté tous les tours. On demande seulement le ${n}^{e}.`],
    ],
  }),
);

/** Cubes, sans 3 : 3 × 3 = 3², deux pièges différents donneraient le même nombre. */
const TROIS = () => grille(2, 9, 3, 3, (p) => p.a !== 3);

const P3 = probleme("Problème : des groupes dans des groupes", () => TROIS(), "Les billes", ({ a }) => ({
  enonce: `**${a} coffres** contiennent chacun **${a} sacs** de **${a} billes**. Combien y a-t-il de billes ?`,
  unite: "billes",
  dessin: { k: "coffres", n: a },
  pieges: [
    [a * 3, MULTIPLIE],
    [a ** 2, "Il manque un étage : les coffres, les sacs et les billes."],
  ],
}));

const P4 = probleme("Problème : le volume d'un cube", () => TROIS(), "Le grand cube", ({ a }) => ({
  enonce: `Un grand cube a **${a} petits cubes** sur chaque arête. Combien de petits cubes contient-il ?`,
  unite: "petits cubes",
  dessin: { k: "cube", arete: a },
  pieges: [
    [a * 3, MULTIPLIE],
    [a ** 2, "Là, tu n'as compté qu'une seule couche."],
  ],
}));

export const GABARITS = { G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11, G12, P1, P2, P3, P4, ...GABARITS_N2, ...GABARITS_N3, ...GABARITS_N4, ...GABARITS_N5, ...GABARITS_N6, ...GABARITS_N7, ...GABARITS_N8, ...GABARITS_EXAMEN } as unknown as Record<GabaritId, Gabarit>;
