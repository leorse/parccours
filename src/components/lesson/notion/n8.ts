import { controle, cours, dm, exercices, fixe, g, rappel } from "./fabrique";
import type { Notion } from "./types";

// MATH · 3ème · Calculs numériques · Notion N8 « la puissance d'un produit ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N8-puissance-d-un-produit.md
// Contenu provisoire, à faire relire par un enseignant.

const VAUT = "Celle-ci vaut bien 216. Cherche celle qui vaut autre chose.";

const etapes = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "Les gouttes de rosée",
    repliques: [
      { qui: "gribouille", texte: "Oh, Rainette ! Tes feuilles sont couvertes de gouttes de rosée !" },
      { qui: "prof", texte: "Au départ, il y avait 1 feuille et 1 goutte. Chaque jour, les feuilles doublent." },
      { qui: "gribouille", texte: "Et les gouttes ?" },
      { qui: "prof", texte: "Sur chaque feuille, leur nombre triple. Après 5 jours : 2^5 feuilles, avec 3^5 gouttes chacune." },
      { qui: "gribouille", texte: "2^5 × 3^5… Les bases sont différentes, je suis bloquée !", humeur: "oups" },
      { qui: "prof", texte: "Chaque jour, le total est multiplié par 2 × 3, donc par 6. C'est la **puissance d'un produit** !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On range par paires",
    bulle: "Chaque 2 trouve un 3 : on forme **3 paires**.",
    corps: [
      { k: "texte", texte: "2^3 × 3^3 = 2 × 2 × 2 × 3 × 3 × 3" },
      { k: "texte", texte: "= (2 × 3) × (2 × 3) × (2 × 3)" },
      { k: "texte", texte: "= 6 × 6 × 6 = **6^3**" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Trouve la base",
    phrase: ["2^3 × 5^3 = ", "^3"],
    attendu: 10,
    pieges: { "7": "7, c'est 2 + 5. On forme des paires 2 × 5." },
    explication: "3 paires (2 × 5), donc 3 facteurs égaux à 10 : 10^3.",
    indice: "Chaque 2 trouve un 5.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Même exposant",
    bulle: "On **multiplie les bases**, et l'exposant ne change pas.",
    corps: [{ k: "texte", texte: "==a^n × b^n est égal à (a × b)^n==." }, { k: "texte", texte: "L'exposant est un nombre entier." }],
  }),
  fixe({
    k: "qcm",
    enonce: "2^5 × 3^5 = ?",
    options: [
      { texte: "6^5" },
      { texte: "6^{10}", pourquoi: "On additionne les exposants quand la base est la même. Ici, on forme 5 paires (2 × 3)." },
      { texte: "5^5", pourquoi: "On multiplie les bases, on ne les additionne pas : 2 × 3 = 6." },
    ],
    bonne: 0,
    explication: "5 paires (2 × 3), donc 5 facteurs égaux à 6.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "L'astuce du 10",
    bulle: "Quand tu vois des 2 et des 5, pense au **10** !",
    corps: [
      { k: "texte", texte: "2^4 × 5^4 = (2 × 5)^4" },
      { k: "texte", texte: "= 10^4 = **10 000**" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Calcule astucieusement",
    phrase: ["2^6 × 5^6 = ", ""],
    attendu: 1000000,
    pieges: { "60": "60, c'est 10 × 6. Ici, on calcule 10^6.", "100000": "Il manque un zéro : 10^6 a 6 zéros." },
    explication: "(2 × 5)^6 = 10^6 = 1 000 000.",
    indice: "2 × 5 = 10.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Et pour une division ?",
    bulle: "Même exposant : on **divise les bases**, et l'exposant ne change pas.",
    corps: [
      { k: "texte", texte: "6^5 / 3^5 = (2^5 × 3^5) / 3^5 = **2^5**" },
      { k: "texte", texte: "Pour b non nul, ==a^n / b^n est égal à (a / b)^n==." },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Trouve la base",
    phrase: ["12^4 / 4^4 = ", "^4"],
    attendu: 3,
    pieges: { "8": "8, c'est 12 − 4. On divise les bases.", "48": "48, c'est 12 × 4. Ici, c'est une division." },
    explication: "12 ÷ 4 = 3, et l'exposant reste 4.",
    indice: "L'exposant est le même en haut et en bas : divise les bases.",
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 3^4 × 5^4 ?" },
      { qui: "gribouille", texte: "3 × 5 = 15 et 4 + 4 = 8, donc 15^8 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut 3^4 × 5^4 ?",
        options: ["15^8", "8^4", "15^4"],
        bonne: 2,
        ok: "Oui ! Quatre paires (3 × 5), donc quatre facteurs 15.",
        ko: "Compte les paires (3 × 5).",
        kos: ["Quatre 3 et quatre 5, ça fait 4 paires, donc 4 facteurs 15.", "On multiplie les bases : 3 × 5 = 15.", ""],
      },
      { qui: "gribouille", texte: "Chaque 3 prend un 5 : ça fait 4 paires, pas 8. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "MÉTHODE",
    titre: "Quelle règle choisir ?",
    bulle: "Regarde d'abord ce qui est **pareil** : la base ou l'exposant ?",
    corps: [
      { k: "texte", texte: "Même base, on additionne les exposants : 2^3 × 2^4 = **2^7**" },
      { k: "texte", texte: "Même exposant, on multiplie ou on divise les bases : 2^3 × 5^3 = **10^3**" },
      { k: "texte", texte: "Ni l'un ni l'autre, aucune de ces deux règles ne s'applique : 2^3 × 5^2" },
    ],
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    grille: true,
    options: [{ texte: "2^3 × 3^3", pourquoi: VAUT }, { texte: "6^3", pourquoi: VAUT }, { texte: "6^6" }, { texte: "216", pourquoi: VAUT }],
    bonne: 2,
    explication: "Les trois autres valent 216, c'est-à-dire 6^3.",
  }),
  fixe({
    k: "monologue",
    bulles: ["Quand les exposants sont égaux, chaque facteur a **trouve un facteur b**.", "On forme **n paires** (a × b).", "On **multiplie les bases**, et l'exposant ne change pas."],
    suite: {
      question: "Pourquoi 2^5 × 3^5 est-il égal à 6^5, et pas à 6^{10} ?",
      criteres: [
        { ok: "Tu parles des paires 2 × 3", manque: "Parle des paires 2 × 3", re: "paire|regroup|(?<![\\d^])2 ?(×|x|\\*|fois|et|avec) ?3" },
        { ok: "Tu dis qu'il y en a 5", manque: "Dis combien il y a de paires", re: "(5|cinq) (paires|fois|groupes|facteurs)|meme exposant" },
        { ok: "Tu conclus à 5 facteurs égaux à 6", manque: "Conclus : quel est le nombre répété ?", re: "6|six" },
      ],
      suggestion: "On range les facteurs par paires : 2 × 3 = 6. Il y a 5 paires, donc 5 facteurs 6 : 6^5.",
      erreur: "additionn\\w* (les|leurs) (exposants|bases)|(?<![\\d^])5 ?(\\+|plus) ?5(?!\\d)",
    },
  }),
  fixe({ k: "bilan", points: ["a^n × b^n est égal à (a × b)^n.", "Pour b non nul, a^n / b^n est égal à (a / b)^n.", "L'exposant ne change pas.", "2^n × 5^n = 10^n : pratique pour calculer vite.", "2^5 × 3^5 vaut **6^5**, et non 6^{10}."] }),
];

export const N8: Notion = {
  id: "N8",
  titre: "Multiplier ou diviser avec le même exposant",
  ami: "rainette",
  reverberes: [
    cours("Feuilles et gouttes de rosée", "Même exposant, bases différentes : on peut regrouper les bases.", "Il y a de la rosée partout ! On compte les gouttes ?", etapes, 7),
    exercices(
      "Même exposant, bases différentes",
      "Regrouper ou séparer les bases, et choisir la bonne règle.",
      "Un 2, un 3… je forme des paires !",
      [g("N8-G1", "nombre"), g("N8-G2", "qcm"), g("N8-G3", "qcm"), g("N8-G5", "dialogue"), g("N8-G6", "nombre"), g("N8-G10", "nombre"), g("N8-G7", "qcm"), g("N8-G9", "qcm"), g("N8-P1", "qcm")],
      ["Même exposant : on multiplie, ou on divise, les bases.", "Même base : on additionne les exposants.", "Ni l'un ni l'autre : aucune de ces deux règles ne s'applique."],
    ),
    rappel(
      "Quelques défis sur toutes les règles vues jusqu'ici.",
      [g("G10", "qcm"), g("N3-G1", "qcm"), g("N4-G2", "qcm"), g("N5-G2", "qcm"), g("N6-G3", "qcm"), g("N7-G1", "nombre")],
      ["Un produit de même base : on additionne les exposants.", "Un quotient de même base : on soustrait les exposants.", "Une puissance de puissance : on multiplie les exposants."],
    ),
    dm([
      g("G11", "ordre"),
      g("N3-G9", "qcm"),
      g("N4-G7", "trous"),
      g("N5-G10", "nombre"),
      g("N6-G3", "qcm"),
      g("N7-G9", "qcm"),
      g("N8-G1", "nombre"),
      g("N8-G10", "qcm"),
      g("N8-P1", "qcm"),
      g("N8-G2", "ouverte"),
    ]),
    controle([
      g("N8-G1", "nombre"),
      g("N8-G2", "qcm"),
      g("N8-G3", "qcm"),
      g("N8-G4", "vraiFaux"),
      g("N8-G6", "nombre"),
      g("N8-G7", "qcm"),
      g("N8-G8", "qcm"),
      g("N8-G9", "qcm"),
      g("N8-G10", "nombre"),
      g("N8-P1", "qcm"),
    ]),
  ],
};
