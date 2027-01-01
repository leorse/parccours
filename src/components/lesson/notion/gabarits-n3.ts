import { C, E, MOINS, cleDe as id, grille, melange, nb, ouverte, pieges, pw, qcm, type P } from "./outils";
import type { Gabarit } from "./types";

// Gabarits de la notion N3, « les exposants négatifs ». Tirages finis : chacun peut être vérifié.
// Le clavier n'accepte ni signe moins ni fraction : ces réponses passent par un QCM ou des trous.

const val = ({ a, n }: P) => a ** n;
const fraction = (v: number) => `1/${nb(v)}`;
const oppose = (v: number) => `${MOINS}${nb(v)}`;
const cle = ({ a, n }: P) => id(a, -n);
const couples = (p: P) => [cle(p)];

/** C et les exposants −1. */
const C1 = (): P[] => [...grille(2, 10, 1, 1), ...C()];

const SIGNE = "Le signe moins est dans l'exposant : il ne rend pas le résultat négatif.";
const FACTEURS = "L'exposant compte les facteurs, on ne multiplie pas par lui.";
const produit = ({ a, n }: P) => `On ne multiplie pas ${a} par ${MOINS}${n}.`;
const calcul = (p: P) => (p.n === 1 ? `${pw(p.a, -1)} = 1/${p.a} : c'est l'inverse de ${p.a}.` : `${pw(p.a, -p.n)} = 1/${pw(p.a, p.n)} = ${fraction(val(p))}.`);

const G1: Gabarit<P> = {
  libelle: "Écrire une puissance d'exposant négatif en fraction",
  tirages: E,
  cle,
  couples,
  formats: {
    qcm: (p, alea) =>
      qcm(
        `${pw(p.a, -p.n)} = ?`,
        `1/${pw(p.a, p.n)}`,
        [
          [`${MOINS}${pw(p.a, p.n)}`, SIGNE],
          [pw(p.a, p.n), `Tu as oublié le signe moins : il veut dire 1 divisé par ${pw(p.a, p.n)}.`],
          [`1/(${p.a} × ${p.n})`, FACTEURS],
        ],
        `Le signe moins de l'exposant veut dire 1 divisé par ${pw(p.a, p.n)}.`,
        alea,
      ),
  },
};

const G2: Gabarit<P> = {
  libelle: "Écrire une fraction avec un exposant négatif",
  tirages: E,
  cle,
  couples,
  formats: {
    qcm: (p, alea) =>
      qcm(
        `1/${pw(p.a, p.n)} = ?`,
        pw(p.a, -p.n),
        [
          [`${MOINS}${pw(p.a, p.n)}`, `Ce nombre est négatif, alors que 1/${pw(p.a, p.n)} est positif.`],
          [pw(p.a, p.n), "Il manque le « 1 divisé par » : l'exposant doit être négatif."],
          [pw(p.n, -p.a), "Tu as échangé la base et l'exposant."],
        ],
        `1 divisé par ${pw(p.a, p.n)} s'écrit ${pw(p.a, -p.n)}.`,
        alea,
      ),
  },
};

const G3: Gabarit<P> = {
  libelle: "Calculer avec un exposant négatif",
  tirages: C1,
  cle,
  couples,
  formats: {
    nombre: (p) => ({
      k: "nombre",
      titre: "Complète la fraction",
      phrase: [`${pw(p.a, -p.n)} = 1/`, ""],
      attendu: val(p),
      pieges: pieges(val(p), [
        [p.a * p.n, FACTEURS],
        [p.a + p.n, "Une puissance est une multiplication répétée, pas une addition."],
      ]),
      explication: calcul(p),
      indice: `Calcule ${pw(p.a, p.n)} : c'est le nombre sous la barre.`,
    }),
  },
};

const G4: Gabarit<P> = {
  libelle: "Calculer avec un exposant négatif",
  tirages: C,
  cle,
  couples,
  formats: {
    qcm: (p, alea) =>
      qcm(
        `${pw(p.a, -p.n)} = ?`,
        fraction(val(p)),
        [
          [oppose(val(p)), SIGNE],
          [oppose(p.a * p.n), produit(p)],
          [fraction(p.a * p.n), FACTEURS],
        ],
        calcul(p),
        alea,
        { grille: true },
      ),
    ouverte: (p) =>
      ouverte(
        `Pourquoi ${pw(p.a, -p.n)} n'est-il pas un nombre négatif ?`,
        [
          ["Tu dis que le signe moins veut dire « 1 divisé par »", "Dis ce que veut dire le signe moins de l'exposant", "divis|inverse|fraction|1 ?[/÷:]|(1|un) sur"],
          [`Tu donnes la valeur ${fraction(val(p))}`, `Donne la valeur : ${fraction(val(p))}`, `1 ?[/÷:] ?(${val(p)}|${p.a})|(1|un) (sur|divise par) (${val(p)}|${p.a})`],
          ["Tu conclus que le résultat est positif", "Conclus : le résultat est positif", "positi|pas (un nombre |un resultat )?negati|jamais negati|(plus grand que|superieur a) (0|zero)"],
        ],
        `${calcul(p)} En divisant 1 par ${nb(val(p))}, on obtient un nombre positif.`,
        `[−-] ?(${val(p)}|${p.a * p.n})(?!\\d)|(resultat|nombre|reponse) (est )?negati`,
      ),
  },
};

const G5: Gabarit<P & { vrai: boolean }> = {
  libelle: "Juger une égalité avec un exposant négatif",
  tirages: () => C().flatMap((p) => [true, false].map((vrai) => ({ ...p, vrai }))),
  cle: (t) => `${cle(t)}${t.vrai ? "=" : "≠"}`,
  couples,
  formats: {
    vraiFaux: (t) => {
      const pourquoi = `${calcul(t)} C'est un nombre positif.`;
      return {
        k: "qcm",
        tag: "Vrai ou faux",
        enonce: "Cette égalité est-elle vraie ?",
        contexte: `${pw(t.a, -t.n)} = ${t.vrai ? fraction(val(t)) : oppose(val(t))}`,
        options: [
          { texte: "Vrai", pourquoi },
          { texte: "Faux", pourquoi },
        ],
        bonne: t.vrai ? 0 : 1,
        explication: pourquoi,
      };
    },
  },
};

const G6: Gabarit<P> = {
  libelle: "Trouver l'intrus parmi les exposants négatifs",
  tirages: C,
  cle,
  couples,
  formats: {
    qcm: (p, alea) => {
      const egale = `Celle-ci vaut bien ${fraction(val(p))}. Cherche celle qui vaut autre chose.`;
      return qcm(
        "Trouve l'intrus",
        oppose(val(p)),
        [
          [pw(p.a, -p.n), egale],
          [`1/${pw(p.a, p.n)}`, egale],
          [fraction(val(p)), egale],
        ],
        `${oppose(val(p))} est négatif, alors que les trois autres valent ${fraction(val(p))}.`,
        alea,
        { tag: "L'intrus", grille: true },
      );
    },
  },
};

const G7: Gabarit<{ a: number }> = {
  libelle: "Descendre les exposants sous zéro",
  tirages: () => grille(2, 10, 1, 1).map(({ a }) => ({ a })),
  cle: ({ a }) => String(a),
  couples: ({ a }) => [id(a, 0), id(a, -1), id(a, -2)],
  formats: {
    trous: ({ a }, alea) => {
      const [un, deux] = [fraction(a), fraction(a * a)];
      const marche = `Descends une marche à la fois : 1 ÷ ${a}, puis encore ÷ ${a}.`;
      return {
        k: "trous",
        titre: "Descends sous zéro",
        phrase: [`${pw(a, 0)} = 1, puis ${pw(a, -1)} = `, `, puis ${pw(a, -2)} = `, ""],
        mots: melange([un, deux, oppose(a)], alea),
        attendus: [un, deux],
        pieges: { [oppose(a)]: `On divise par ${a} à chaque marche : le résultat reste positif.`, [un]: marche, [deux]: marche },
        explication: `1 ÷ ${a} = ${un}, puis ${un} ÷ ${a} = ${deux}.`,
        indice: `Quand l'exposant perd 1, on divise par ${a}.`,
      };
    },
  },
};

const G8: Gabarit<P & { dit: "valeur" | "produit" }> = {
  libelle: "Corriger une erreur de signe",
  tirages: () => C().flatMap((p) => (["valeur", "produit"] as const).map((dit) => ({ ...p, dit }))),
  cle: (t) => `${cle(t)}=${t.dit}`,
  couples,
  formats: {
    dialogue: (t, alea) => {
      const { a, n, dit } = t;
      const options = melange(
        [
          { texte: fraction(val(t)), ko: "" },
          { texte: oppose(val(t)), ko: SIGNE },
          { texte: oppose(a * n), ko: produit(t) },
        ],
        alea,
      );
      return {
        k: "dialogue",
        interactif: true,
        titre: "Aide Gribouille",
        repliques: [
          { qui: "prof", texte: `Gribouille, combien vaut ${pw(a, -n)} ?` },
          { qui: "gribouille", texte: dit === "valeur" ? `Il y a un signe moins, donc ${pw(a, -n)} = ${oppose(val(t))} !` : `${a} fois ${MOINS}${n}, donc ${pw(a, -n)} = ${oppose(a * n)} !` },
          {
            qui: "question",
            texte: `Aide Gribouille : combien vaut ${pw(a, -n)} ?`,
            options: options.map((o) => o.texte),
            bonne: options.findIndex((o) => !o.ko),
            ok: `Oui ! ${calcul(t)}`,
            ko: SIGNE,
            kos: options.map((o) => o.ko),
          },
          { qui: "gribouille", texte: "Le signe moins de l'exposant veut dire « 1 divisé par ». J'ai compris !", humeur: "contente" },
        ],
      };
    },
  },
};

const G9: Gabarit<P> = {
  libelle: "Retrouver un exposant négatif",
  tirages: C,
  cle,
  couples,
  formats: {
    qcm: (p, alea) =>
      qcm(
        `${fraction(val(p))} = ${p.a} puissance ?`,
        `${MOINS}${p.n}`,
        [
          [String(p.n), `${pw(p.a, p.n)} = ${nb(val(p))}. Ici, on a 1 divisé par ${nb(val(p))}.`],
          [`${MOINS}${p.n - 1}`, `Il manque un facteur : cela donne ${fraction(p.a ** (p.n - 1))}.`],
        ],
        calcul(p),
        alea,
        { grille: true },
      ),
  },
};

/** Quatre exposants parmi −3 à 2, dans l'ordre croissant. */
const QUATRE = (() => {
  const e = [-3, -2, -1, 0, 1, 2];
  return e.flatMap((x, i) => e.slice(i + 1).map((y) => e.filter((z) => z !== x && z !== y)));
})();

const G10: Gabarit<{ a: number; exposants: number[] }> = {
  libelle: "Ranger des puissances d'exposants négatifs et positifs",
  tirages: () => [2, 3, 4, 5].flatMap((a) => QUATRE.map((exposants) => ({ a, exposants }))),
  cle: ({ a, exposants }) => `${a}/${exposants.join(",")}`,
  couples: ({ a, exposants }) => exposants.map((e) => id(a, e)),
  formats: {
    ordre: ({ a, exposants }, alea) => {
      const valeur = (e: number) => (e < 0 ? fraction(a ** -e) : nb(a ** e));
      return {
        k: "ordre",
        titre: "Range dans l'ordre croissant",
        invite: "Touche une puissance…",
        items: melange(exposants, alea).map((e) => ({ id: id(a, e), texte: pw(a, e), date: `= ${valeur(e)}` })),
        ordre: exposants.map((e) => id(a, e)),
        explication: `${exposants.map(valeur).join(" < ")}.`,
        indice: "Écris chaque valeur. Celles qui ont un exposant négatif sont plus petites que 1.",
      };
    },
  },
};

const G11: Gabarit<P & { repere: 0 | 1 }> = {
  libelle: "Comparer à 0 ou à 1",
  tirages: () => C1().flatMap((p) => ([0, 1] as const).map((repere) => ({ ...p, repere }))),
  cle: (t) => `${cle(t)}/${t.repere}`,
  couples,
  formats: {
    qcm: (t, alea) => {
      const texte = `${pw(t.a, -t.n)} = ${fraction(val(t))} : c'est entre 0 et 1.`;
      const [bonne, autre] = t.repere === 0 ? ["plus grand", "plus petit"] : ["plus petit", "plus grand"];
      return qcm(
        `Compare ${pw(t.a, -t.n)} et ${t.repere}`,
        `${bonne} que ${t.repere}`,
        [
          [`${autre} que ${t.repere}`, texte],
          [`égal à ${t.repere}`, texte],
        ],
        texte,
        alea,
        { phrase: `${pw(t.a, -t.n)} est ___` },
      );
    },
  },
};

const P1: Gabarit<P> = {
  libelle: "Problème : remonter le temps",
  tirages: () => grille(2, 5, 2, 4, ({ a, n }) => !(a === 2 && n === 2)),
  cle,
  couples,
  formats: {
    qcm: (p, alea) =>
      qcm(
        `Aujourd'hui, une feuille de nénuphar est entière. Sa surface est multipliée par ${p.a} chaque jour. Quelle fraction de feuille y avait-il **${p.n} jours avant** ?`,
        fraction(val(p)),
        [
          [oppose(val(p)), "Une surface n'est jamais négative."],
          [fraction(p.a * p.n), `Chaque jour en arrière, on divise par ${p.a}.`],
        ],
        `On divise ${p.n} fois par ${p.a} : ${pw(p.a, -p.n)} = ${fraction(val(p))}.`,
        alea,
        { grille: true },
      ),
  },
};

export const GABARITS_N3 = { "N3-G1": G1, "N3-G2": G2, "N3-G3": G3, "N3-G4": G4, "N3-G5": G5, "N3-G6": G6, "N3-G7": G7, "N3-G8": G8, "N3-G9": G9, "N3-G10": G10, "N3-G11": G11, "N3-P1": P1 };
