import { controle, cours, dm, exercices, fixe, g, rappel } from "./fabrique";
import type { Notion } from "./types";

// MATH · 3ème · Calculs numériques · Notion N6 « diviser deux puissances de même base ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N6-quotient-de-puissances.md
// Contenu provisoire, à faire relire par un enseignant.

const PLUS = "On additionne les exposants pour une multiplication. Ici, on divise.";
const VAUT = "Celle-ci vaut bien 5^2. Cherche celle qui vaut autre chose.";

const etapes = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "Deux photos de la mare",
    repliques: [
      { qui: "gribouille", texte: "Regarde, Rainette : une photo du jour 2 et une du jour 6 !" },
      { qui: "prof", texte: "Au jour 2, il y avait 2^2 nénuphars. Au jour 6, il y en avait 2^6." },
      { qui: "gribouille", texte: "Combien de fois plus ? Il faut diviser ?" },
      { qui: "prof", texte: "Oui : 2^6 divisé par 2^2." },
      { qui: "gribouille", texte: "64 divisé par 4… Et avec des puissances, comment on fait ?", humeur: "oups" },
      { qui: "prof", texte: "On simplifie les facteurs communs. C'est le **quotient de deux puissances** !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On simplifie",
    bulle: "Deux facteurs se simplifient en haut et en bas. Il en reste **4**.",
    corps: [
      { k: "texte", texte: "2^6 / 2^2 = (2 × 2 × 2 × 2 × 2 × 2) / (2 × 2)" },
      { k: "texte", texte: "= 2 × 2 × 2 × 2 = **2^4**" },
      { k: "texte", texte: "Il y a 2^4, donc 16 fois plus de nénuphars." },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Trouve l'exposant",
    phrase: ["3^7 / 3^2 = 3", ""],
    exposant: true,
    attendu: 5,
    pieges: { "9": "9, c'est 7 + 2 : ce serait pour une multiplication. Ici, on divise." },
    explication: "2 facteurs se simplifient : 7 − 2 = 5.",
    indice: "Simplifie les facteurs communs, puis compte ceux qui restent.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "On soustrait les exposants",
    bulle: "Toujours celui du **haut** moins celui du **bas**.",
    corps: [{ k: "texte", texte: "Pour a non nul, ==a^{m} / a^n est égal à a^{m−n}==." }, { k: "texte", texte: "Les exposants sont des nombres entiers." }],
  }),
  fixe({
    k: "qcm",
    enonce: "10^8 / 10^2 = ?",
    options: [
      { texte: "10^4", pourquoi: "On ne divise pas les exposants : 2 facteurs se simplifient sur 8." },
      { texte: "10^6" },
      { texte: "10^{10}", pourquoi: PLUS },
      { texte: "1^6", pourquoi: "Ce sont les facteurs qui se simplifient, pas les bases." },
    ],
    bonne: 1,
    explication: "8 − 2 = 6 : il reste 6 facteurs égaux à 10.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "Plus de facteurs en bas",
    bulle: "S'il reste des facteurs **en bas**, l'exposant est **négatif**.",
    corps: [
      { k: "texte", texte: "2^4 / 2^6 = 1/2^2 = **2^{−2}**, car 4 − 6 = −2" },
      { k: "texte", texte: "5^3 / 5^3 = 5^0 = **1** : un nombre divisé par lui-même" },
    ],
  }),
  fixe({
    k: "qcm",
    enonce: "3^2 / 3^5 = ?",
    options: [
      { texte: "3^3", pourquoi: "Il y a plus de facteurs en bas : 2 − 5 = −3." },
      { texte: "3^7", pourquoi: PLUS },
      { texte: "3^{−3}" },
    ],
    bonne: 2,
    explication: "2 − 5 = −3 : il reste 3 facteurs en bas.",
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 5^3 / 5^7 ?" },
      { qui: "gribouille", texte: "7 − 3 = 4, donc 5^4 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut 5^3 / 5^7 ?",
        options: ["5^{−4}", "5^4", "5^{10}"],
        bonne: 0,
        ok: "Oui ! 3 − 7 = −4 : il reste quatre facteurs en bas.",
        ko: "Fais l'exposant du haut moins celui du bas.",
        kos: ["", "Attention à l'ordre : celui du haut moins celui du bas, 3 − 7.", PLUS],
      },
      { qui: "gribouille", texte: "On divise par plus grand que soi : c'est plus petit que 1. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "MÉTHODE",
    titre: "Haut moins bas",
    bulle: "Un nombre tout seul a toujours l'**exposant 1**.",
    corps: [
      { k: "texte", texte: "7^4 / 7 = 7^4 / 7^1 = **7^3**" },
      { k: "texte", texte: "Plus de facteurs en haut : l'exposant est positif." },
      { k: "texte", texte: "Plus de facteurs en bas : l'exposant est négatif." },
    ],
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    grille: true,
    options: [{ texte: "5^6 / 5^4", pourquoi: VAUT }, { texte: "5^8 / 5^4" }, { texte: "5^3 / 5", pourquoi: VAUT }, { texte: "5^2", pourquoi: VAUT }],
    bonne: 1,
    explication: "8 − 4 = 4 : celle-ci vaut 5^4, les autres 5^2.",
  }),
  fixe({
    k: "monologue",
    bulles: ["Dans un quotient, les facteurs du haut et du bas se **simplifient**.", "On **soustrait** donc les exposants : celui du haut moins celui du bas.", "S'il reste des facteurs **en bas**, l'exposant est **négatif**."],
    suite: {
      question: "Pourquoi 2^4 / 2^6 est-il égal à 2^{−2}, et pas à 2^2 ?",
      criteres: [
        { ok: "Tu parles de simplifier, ou de 4 − 6", manque: "Parle de simplifier les facteurs, ou de 4 − 6", re: "simplif|soustra|4 ?([−-]|moins) ?6" },
        { ok: "Tu dis qu'il reste 2 facteurs en bas", manque: "Dis ce qu'il reste en bas", re: "en bas|dessous|denominateur|1 ?/|1 sur|1 divise" },
        { ok: "Tu conclus que l'exposant est −2", manque: "Conclus : que vaut l'exposant ?", re: "([−-]|moins) ?2(?!\\d)|negati" },
      ],
      suggestion: "On simplifie 4 facteurs en haut et en bas. Il reste 2 facteurs en bas : 1/2^2, donc 2^{−2}.",
      erreur: "(additionn|divis|multipli)\\w* (les|leurs) exposants",
    },
  }),
  fixe({ k: "bilan", points: ["Pour a non nul, a^{m} / a^n est égal à a^{m−n}.", "On fait l'exposant du haut moins celui du bas.", "a^n / a^n = a^0 = **1**.", "2^4 / 2^6 vaut **2^{−2}**, et non 2^2."] }),
];

export const N6: Notion = {
  id: "N6",
  titre: "Diviser deux puissances de même base",
  ami: "rainette",
  reverberes: [
    cours("Deux photos de la mare", "Pour diviser deux puissances de même base, on simplifie les facteurs communs.", "J'ai retrouvé deux photos de la mare. Combien de fois plus de nénuphars ?", etapes),
    exercices(
      "Haut moins bas",
      "Diviser des puissances de même base, même quand il y a plus de facteurs en bas.",
      "En haut, en bas… je simplifie et je compte ce qui reste !",
      [g("N6-G1", "nombre"), g("N6-G2", "qcm"), g("N6-G3", "qcm"), g("N6-G6", "nombre"), g("N6-G5", "dialogue"), g("N6-G7", "nombre"), g("N6-G8", "nombre"), g("N6-P1", "qcm")],
      ["Même base : on soustrait les exposants.", "Toujours celui du haut moins celui du bas.", "Un nombre non nul divisé par lui-même donne 1."],
    ),
    rappel(
      "Quelques défis sur les exposants, les puissances de 10 et les produits de puissances.",
      [g("G8", "nombre"), g("N2-G2", "qcm"), g("N3-G9", "qcm"), g("N4-G3", "qcm"), g("N5-G1", "nombre"), g("N5-G2", "qcm")],
      ["a^{−n} est égal à 1/a^n.", "Dans 10^{−n}, le 1 est au n-ième rang après la virgule.", "Même base : a^{m} × a^n est égal à a^{m+n}."],
    ),
    dm([
      g("G7", "nombre"),
      g("N2-G3", "nombre"),
      g("N3-P1", "qcm"),
      g("N4-G9", "ordre"),
      g("N5-G5", "nombre"),
      g("N5-G10", "nombre"),
      g("N6-G1", "nombre"),
      g("N6-G3", "qcm"),
      g("N6-P1", "qcm"),
      g("N6-G5", "ouverte"),
    ]),
    controle([
      g("N6-G1", "nombre"),
      g("N6-G2", "qcm"),
      g("N6-G3", "qcm"),
      g("N6-G4", "vraiFaux"),
      g("N6-G6", "nombre"),
      g("N6-G7", "nombre"),
      g("N6-G8", "nombre"),
      g("N6-G9", "qcm"),
      g("N6-G3", "qcm"),
      g("N6-P1", "qcm"),
    ]),
  ],
};
