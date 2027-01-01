import { dm, fixe, g, rappel } from "./fabrique";
import type { Notion, Source } from "./types";

// MATH · 3ème · Calculs numériques · Notion N2 « les exposants 1 et 0 ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N2-exposants-1-et-0.md
// Contenu provisoire, à faire relire par un enseignant.

const VAUT_1 = "Celle-ci vaut 1, comme deux autres. Cherche celle qui vaut autre chose.";

const cours: Source[] = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "Remonter le temps",
    repliques: [
      { qui: "gribouille", texte: "Rainette, tes nénuphars doublent toujours chaque jour ?" },
      { qui: "prof", texte: "Oui ! Après 3 jours, j'en avais 2^3, c'est-à-dire 8." },
      { qui: "gribouille", texte: "Et après un seul jour ?" },
      { qui: "prof", texte: "2^1. L'exposant 1 dit qu'il y a un seul facteur." },
      { qui: "gribouille", texte: "Et au tout début, après 0 jour ? 2^0… il n'y avait rien ?", humeur: "oups" },
      { qui: "prof", texte: "Si, souviens-toi : j'avais déjà un nénuphar ! Remontons le temps pour comprendre les **exposants 1 et 0**.", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Un seul facteur",
    bulle: "Au jour 1, il n'y a qu'un seul facteur !",
    corps: [
      { k: "nenuphars", facteur: 2, jours: 3 },
      { k: "texte", texte: "2^1 = 2. Pour tout nombre a, ==a^1 est égal à a==." },
    ],
  }),
  fixe({
    k: "qcm",
    enonce: "7^1 = ?",
    grille: true,
    options: [
      { texte: "1", pourquoi: "1, c'est l'exposant : il compte les facteurs. Ici, le seul facteur est 7." },
      { texte: "7" },
      { texte: "8", pourquoi: "8, c'est 7 + 1. L'exposant ne s'ajoute pas à la base." },
      { texte: "0", pourquoi: "Il y a bien un facteur : 7. Le résultat n'est pas nul." },
    ],
    bonne: 1,
    explication: "7^1, c'est un seul facteur égal à 7.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On remonte le temps",
    bulle: "Un jour en arrière, l'exposant perd 1 et le nombre de nénuphars est **divisé par 2**.",
    corps: [
      { k: "texte", texte: "Jour 3 : 2^3 = **8**" },
      { k: "texte", texte: "Jour 2 : 2^2 = 8 ÷ 2 = **4**" },
      { k: "texte", texte: "Jour 1 : 2^1 = 4 ÷ 2 = **2**" },
      { k: "texte", texte: "Départ : 2^0 = 2 ÷ 2 = **1**" },
    ],
  }),
  fixe({
    k: "trous",
    titre: "À toi de descendre les marches",
    phrase: ["3^2 = 9, puis 3^1 = ", ", puis 3^0 = ", ""],
    mots: ["0", "1", "3"],
    attendus: ["3", "1"],
    pieges: { "0": "On divise par 3 à chaque marche : 9 ÷ 3, puis 3 ÷ 3. On n'arrive jamais à 0." },
    explication: "9 ÷ 3 = 3, puis 3 ÷ 3 = 1.",
    indice: "Quand l'exposant perd 1, on divise par 3.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "L'exposant 0",
    bulle: "Ça marche avec tous les nombres, sauf 0 : on dit « a **non nul** ».",
    corps: [
      { k: "texte", texte: "Pour tout nombre a non nul, ==a^0 est égal à 1==." },
      { k: "texte", texte: "5^0 = **1**" },
      { k: "texte", texte: "10^0 = **1**" },
      { k: "texte", texte: "0,5^0 = **1**" },
    ],
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 9^0 ?" },
      { qui: "gribouille", texte: "Zéro facteur, donc zéro. 9^0 = 0 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut 9^0 ?",
        options: ["0", "1", "9"],
        bonne: 1,
        ok: "Oui ! Un nombre non nul à la puissance 0 vaut 1.",
        ko: "Un nombre non nul à la puissance 0 vaut 1.",
        kos: ["Pour passer de 9^1 à 9^0, on divise par 9 : 9 ÷ 9 ne fait pas 0.", "", "9, c'est 9^1 : un facteur. Avec l'exposant 0, il n'y en a plus."],
      },
      { qui: "gribouille", texte: "81, puis 9, puis 1 : on divise par 9 à chaque fois. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Calcule",
    phrase: ["10^0 = ", ""],
    attendu: 1,
    pieges: { "0": "L'exposant est 0, mais pas le résultat. Pense à 10 ÷ 10.", "10": "10, c'est 10^1. Ici, l'exposant est 0." },
    explication: "10^0 = 1, comme pour tout nombre non nul.",
    indice: "Pars de 10^1 = 10, puis divise par 10.",
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    grille: true,
    options: [{ texte: "8^0", pourquoi: VAUT_1 }, { texte: "15^0", pourquoi: VAUT_1 }, { texte: "8^1" }, { texte: "100^0", pourquoi: VAUT_1 }],
    bonne: 2,
    explication: "8^1 = 8, alors que les trois autres valent 1.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Ne les confonds pas",
    bulle: "Pense à la mare : au départ, il y a **1** nénuphar, pas 0 !",
    corps: [
      { k: "texte", texte: "6^1 = **6** : un seul facteur." },
      { k: "texte", texte: "6^0 = **1** : aucun facteur, on reste au 1 de départ." },
    ],
  }),
  fixe({
    k: "monologue",
    bulles: ["Quand l'exposant perd 1, on **divise par la base**.", "Avec l'exposant 1, il reste **un seul facteur** : le nombre lui-même.", "Divise encore une fois : un nombre non nul divisé par lui-même donne **1**."],
    suite: {
      question: "Pourquoi 2^0 vaut-il 1, et pas 0 ?",
      criteres: [
        { ok: "Tu parles de diviser par 2, ou du nénuphar de départ", manque: "Parle de diviser par 2, ou du nénuphar de départ", re: "divis|÷|2 ?[/:] ?2|moitie|nenuphar" },
        { ok: "Tu pars de 2^1 = 2, ou du jour 0", manque: "Pars de 2^1 = 2, ou du jour 0", re: "2 ?\\^ ?1|2¹|puissance 1|exposant 1|2 ?(÷|/|:|divise)|depart|debut|jour 0|0 jour" },
        { ok: "Tu conclus que le résultat est 1", manque: "Conclus : le résultat est 1", re: "= ?1(?!\\d)|(donne|vaut|fait|reste|obtient|trouve|avait) (egal a )?(deja )?(1(?!\\d)|un\\b)|(1|un|seul) nenuphar" },
      ],
      suggestion: "2^1 = 2. Pour passer à 2^0, on divise par 2 : 2 ÷ 2 = 1. C'est le nénuphar du départ !",
      erreur: "(=|vaut|donne|fait|est|obtient) ?(egal a )?(0(?![\\d.,])|zero)",
    },
  }),
  fixe({
    k: "bilan",
    points: ["a^1 est égal à a : un seul facteur.", "a^0 est égal à **1**, pour tout nombre a non nul.", "Quand l'exposant perd 1, on divise par a.", "5^0 vaut **1**, et non 0."],
  }),
];

export const N2: Notion = {
  id: "N2",
  titre: "Les exposants 1 et 0",
  ami: "rainette",
  reverberes: [
    {
      type: "cours",
      titre: "Remonter le temps dans la mare",
      resume: "Que se passe-t-il quand l'exposant vaut 1 ou 0 ? Les nénuphars de Rainette donnent la réponse.",
      accroche: "Et si on remontait le temps dans la mare de Rainette ?",
      puces: ["12 étapes", "6 défis", "≈ 10 min"],
      etapes: cours,
    },
    {
      type: "exercices",
      titre: "Un facteur, ou aucun ?",
      resume: "Calculer avec les exposants 1 et 0, sans tomber dans le piège du zéro.",
      accroche: "Exposant 1, exposant 0… cette fois, je ne me trompe plus !",
      puces: ["8 défis", "≈ 6 min"],
      etapes: [
        g("N2-G1", "qcm"),
        g("N2-G2", "qcm"),
        g("N2-G4", "vraiFaux"),
        g("N2-G6", "trous"),
        g("N2-G3", "nombre"),
        g("N2-G7", "dialogue"),
        g("N2-G5", "qcm"),
        g("N2-P1", "qcm"),
        fixe({ k: "bilan", points: ["Exposant 1 : le nombre lui-même.", "Exposant 0 : toujours 1, si le nombre n'est pas nul.", "L'exposant 0 ne donne jamais 0."] }),
      ],
    },
    rappel(
      "Quelques défis sur le sens de a puissance n, vu juste avant.",
      [g("G3", "trous"), g("G5", "vraiFaux"), g("G7", "nombre"), g("G6", "qcm"), g("G8", "nombre"), g("G10", "qcm")],
      ["Pour n entier au moins égal à 2, a^n est le produit de n facteurs égaux à a.", "En général, a^n n'est pas égal à a × n.", "Échanger la base et l'exposant change presque toujours le résultat."],
    ),
    dm([
      g("G2", "trous"),
      g("G7", "nombre"),
      g("G8", "nombre"),
      g("G9", "nombre"),
      g("G10", "qcm"),
      g(["P1", "P2"], "probleme"),
      g("N2-G6", "trous"),
      g("N2-G3", "nombre"),
      g("N2-G8", "ordre"),
      g("N2-G2", "ouverte"),
    ]),
    {
      type: "controle",
      titre: "Contrôle sur 10",
      resume: "Dix questions d'une traite, sans aide. La correction vient à la fin.",
      accroche: "Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début.",
      puces: ["10 questions", "d'une seule fois"],
      etapes: [
        g("N2-G1", "nombre"),
        g("N2-G2", "nombre"),
        g("N2-G4", "vraiFaux"),
        g("N2-G6", "trous"),
        g("N2-G3", "nombre"),
        g("N2-G5", "qcm"),
        g("N2-G2", "qcm"),
        g("N2-G3", "nombre"),
        g("N2-G8", "ordre"),
        g("N2-P1", "qcm"),
      ],
    },
  ],
};
