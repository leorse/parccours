import type { Etape } from "../types";
import type { Format, GabaritId, Notion, Source } from "./types";

// MATH · 3ème · Calculs numériques · Notion N1 « le sens de a^n ».
// Contenu provisoire, à faire relire par un enseignant.

const fixe = (etape: Etape): Source => ({ source: "fixe", etape });
const g = (gabarit: GabaritId | GabaritId[], format: Format, n?: 2 | 3): Source => ({ source: "genere", gabarit, format, n });

const MULTIPLIE = "L'exposant compte les facteurs, on ne multiplie pas par lui.";
const EGALE = "Celle-ci vaut bien 16. Cherche celle qui vaut autre chose.";

const cours: Source[] = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "L'histoire des nénuphars",
    invitation: "Gribouille arrive au bord de la mare de Rainette… Touche « Lire l'histoire ».",
    repliques: [
      { qui: "gribouille", texte: "Rainette, il paraît que tes nénuphars sont un peu magiques ?" },
      { qui: "prof", texte: "Presque ! Leur nombre double chaque jour. Aujourd'hui, j'en ai un seul." },
      { qui: "gribouille", texte: "Et dans 5 jours, tu en auras combien ?" },
      { qui: "prof", texte: "On multiplie : 2 × 2 × 2 × 2 × 2." },
      { qui: "gribouille", texte: "Que c'est long à écrire…", humeur: "oups" },
      { qui: "prof", texte: "Il existe un raccourci : les **puissances**.", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Un raccourci : la puissance",
    bulle: "Regarde les nénuphars se multiplier, jour après jour !",
    corps: [
      { k: "nenuphars", facteur: 2, jours: 5 },
      { k: "texte", texte: "2 × 2 × 2 × 2 × 2 s'écrit ==2^5== : 5 facteurs égaux à 2." },
    ],
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Base et exposant",
    bulle: "Dans a^n, **a** est la base et **n** l'exposant : le nombre de facteurs.",
    corps: [{ k: "anatomie", base: 3, exposant: 4 }],
  }),
  fixe({
    k: "saisie",
    contexte: "3^4 = 3 × 3 × 3 × 3",
    phrase: ["Dans 3^4, 4 est l'", ""],
    attendu: "exposant",
    confusions: { base: "C'est l'inverse : la base est 3." },
    explication: "4 est l'exposant : il compte les facteurs égaux à 3.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "Trois exemples",
    bulle: "La base peut être un petit nombre, 10, ou même un nombre à virgule !",
    corps: [
      { k: "texte", texte: "3^4 = 3 × 3 × 3 × 3 = **81**" },
      { k: "texte", texte: "10^3 = 10 × 10 × 10 = **1 000**" },
      { k: "texte", texte: "0,5^2 = 0,5 × 0,5 = **0,25**" },
    ],
  }),
  fixe({
    k: "qcm",
    enonce: "Complète",
    phrase: "5^4 est égal à ___",
    options: [
      { texte: "5 × 5 × 5 × 5" },
      { texte: "4 × 4 × 4 × 4 × 4", pourquoi: "Tu as échangé la base et l'exposant." },
      { texte: "5 × 4", pourquoi: MULTIPLIE },
      { texte: "5 + 4", pourquoi: "Une puissance est une multiplication répétée." },
    ],
    bonne: 0,
    explication: "5^4, c'est 4 facteurs égaux à 5.",
  }),
  fixe({
    k: "trous",
    titre: "Dis-le avec une puissance",
    phrase: ["7 × 7 × 7 = ", " puissance ", ""],
    mots: ["3", "21", "7"],
    attendus: ["7", "3"],
    pieges: { "21": "21, c'est 7 × 3. Ici on compte les 7." },
    explication: "7 × 7 × 7, c'est « 7 puissance 3 », qu'on écrit 7^3.",
    indice: "D'abord le nombre répété, puis le nombre de facteurs.",
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    invitation: "Rainette pose une question à Gribouille… Touche « C'est parti ».",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 3^4 ?" },
      { qui: "gribouille", texte: "3^4, c'est 3 × 4, donc 12 !" },
      { qui: "question", texte: "Aide Gribouille : combien vaut 3^4 ?", options: ["12", "81"], bonne: 1, ok: "Oui ! Quatre facteurs égaux à 3.", ko: MULTIPLIE },
      { qui: "gribouille", texte: "3 × 3 × 3 × 3 = 81. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Au carré, au cube",
    bulle: "5^2 se lit « 5 **au carré** » et 5^3 « 5 **au cube** ». Les dessins disent pourquoi !",
    corps: [{ k: "carre-cube", cote: 5 }],
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    options: [
      { texte: "2^4", pourquoi: EGALE },
      { texte: "4^2", pourquoi: EGALE },
      { texte: "2 × 2 × 2 × 2", pourquoi: EGALE },
      { texte: "2 × 4" },
    ],
    bonne: 3,
    explication: "2 × 4 = 8, alors que les trois autres valent 16.",
  }),
  fixe({
    k: "monologue",
    bulles: ["Une puissance, c'est une **multiplication répétée**.", "La **base** dit quel nombre on répète.", "L'**exposant** dit combien de fois il apparaît."],
    suite: {
      question: "Que veut dire 5^3 ?",
      criteres: [
        { ok: "Tu parles de multiplication", manque: "Parle de multiplication", re: "multipli|produit|fois|×|\\d ?[x*] ?\\d" },
        { ok: "Tu dis que 5 est répété", manque: "Dis que 5 est répété", re: "repet|facteurs? egaux|lui[- ]meme|5 ?(x|×|\\*|fois) ?5" },
        { ok: "Tu indiques 3 facteurs", manque: "Indique qu'il y a 3 facteurs", re: "(3|trois) (facteurs|fois)|5 ?(x|×|\\*) ?5 ?(x|×|\\*) ?5" },
      ],
      suggestion: "5^3, c'est 5 × 5 × 5 : trois facteurs égaux à 5.",
    },
  }),
  fixe({
    k: "bilan",
    points: ["a^n est le produit de n facteurs égaux à a.", "a est la **base**, n est l'**exposant**.", "a^2 se lit « a au carré », a^3 « a au cube ».", "2^3 vaut **8**, et non 6."],
  }),
];

export const N1: Notion = {
  id: "N1",
  titre: "Le sens de a^n",
  ami: "rainette",
  reverberes: [
    {
      type: "cours",
      titre: "Les puissances, un raccourci",
      resume: "Les nénuphars de Rainette doublent chaque jour : il faut un raccourci pour l'écrire.",
      accroche: "Rainette connaît un super raccourci. On va la voir ?",
      puces: ["12 étapes", "6 défis", "≈ 10 min"],
      etapes: cours,
    },
    {
      type: "exercices",
      titre: "Écrire et lire les puissances",
      resume: "Passer du produit à la puissance, et retour. Les valeurs changent à chaque passage.",
      accroche: "On s'entraîne à lire les puissances ?",
      puces: ["8 défis", "≈ 6 min"],
      etapes: [
        g("G2", "qcm"),
        g("G3", "trous"),
        g("G4", "saisie", 2),
        g("G4", "saisie", 3),
        g("G5", "vraiFaux"),
        g("G1", "qcm"),
        g("G5", "dialogue"),
        g("G6", "qcm"),
        fixe({ k: "bilan", points: ["a^n s'écrit en produit avec n facteurs égaux à a.", "La base est le nombre répété, l'exposant compte les facteurs.", "« Au carré » : exposant 2. « Au cube » : exposant 3."] }),
      ],
    },
    {
      type: "exercices",
      titre: "Calculer et comparer",
      resume: "Calculer des puissances, retrouver un nombre caché et ranger les résultats.",
      accroche: "Maintenant, on calcule !",
      puces: ["8 défis", "≈ 8 min"],
      etapes: [
        g("G7", "qcm"),
        g("G7", "nombre"),
        g("G8", "nombre"),
        g("G9", "nombre", 3),
        g("G9", "nombre", 2),
        g("G10", "qcm"),
        g("G11", "ordre"),
        g("G10", "monologue"),
        fixe({ k: "bilan", points: ["Pour calculer a^n, on multiplie n facteurs égaux à a.", "a^n n'est pas égal à a × n.", "a^n et n^a sont en général différents."] }),
      ],
    },
    {
      type: "problemes",
      titre: "Les problèmes de Rainette",
      resume: "Quatre situations : écrire la bonne puissance, puis la calculer.",
      accroche: "Rainette nous a préparé des problèmes. On les résout ensemble ?",
      puces: ["4 problèmes", "≈ 8 min"],
      etapes: [
        g("P1", "probleme"),
        g("P2", "probleme"),
        g("P3", "probleme"),
        g("P4", "probleme"),
        fixe({ k: "bilan", points: ["Quand on multiplie plusieurs fois par le même nombre, on écrit une puissance.", "On cherche d'abord le nombre répété, puis le nombre de facteurs.", "On calcule à la fin."] }),
      ],
    },
    {
      type: "dm",
      titre: "Devoir maison sur 10",
      resume: "Dix questions, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.",
      accroche: "Prends ton temps, tu peux t'arrêter et revenir.",
      puces: ["10 questions", "sans limite de temps"],
      etapes: [
        g("G1", "qcm"),
        g("G2", "trous"),
        g("G3", "trous"),
        g("G7", "nombre"),
        g("G7", "nombre"),
        g("G8", "nombre"),
        g("G11", "ordre"),
        g(["P1", "P2"], "probleme"),
        g(["P3", "P4"], "probleme"),
        g("G1", "ouverte"),
      ],
    },
    {
      type: "controle",
      titre: "Contrôle sur 10",
      resume: "Dix questions d'une traite, sans aide. La correction vient à la fin.",
      accroche: "Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début.",
      puces: ["10 questions", "d'une seule fois"],
      etapes: [
        g("G1", "qcm"),
        g("G2", "trous"),
        g("G3", "trous"),
        g("G7", "nombre"),
        g("G7", "nombre"),
        g("G12", "nombre"),
        g("G13", "nombre"),
        g("G9", "nombre"),
        g("G10", "qcm"),
        g("P4", "probleme"),
      ],
    },
  ],
};
