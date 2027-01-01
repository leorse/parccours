import { dm, fixe, g, rappel } from "./fabrique";
import type { Notion, Source } from "./types";

// MATH · 3ème · Calculs numériques · Notion N3 « les exposants négatifs ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N3-exposants-negatifs.md
// Contenu provisoire, à faire relire par un enseignant.

const VAUT = "Celle-ci vaut bien 1/9. Cherche celle qui vaut autre chose.";
const MARCHE = "Descends une marche à la fois : 1 ÷ 3, puis encore ÷ 3.";

const cours: Source[] = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "La feuille d'avant le départ",
    repliques: [
      { qui: "gribouille", texte: "Rainette, au départ tu avais 2^0, donc 1 nénuphar. Et avant ?" },
      { qui: "prof", texte: "Avant, sa feuille grandissait encore. Sa surface doublait chaque jour !" },
      { qui: "gribouille", texte: "Donc la veille, il n'y avait qu'une moitié de feuille ?" },
      { qui: "prof", texte: "Exactement. Et le jour d'avant, la moitié de cette moitié : un quart." },
      { qui: "gribouille", texte: "Un jour avant 0, c'est −1… On peut écrire 2^{−1} ?", humeur: "oups" },
      { qui: "prof", texte: "Oui ! Ce sont les **exposants négatifs**. Continuons à descendre.", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On continue à descendre",
    bulle: "Quand l'exposant perd 1, on **divise par 2**. Même sous zéro !",
    corps: [
      { k: "texte", texte: "2^2 = **4**" },
      { k: "texte", texte: "2^1 = 4 ÷ 2 = **2**" },
      { k: "texte", texte: "2^0 = 2 ÷ 2 = **1**" },
      { k: "texte", texte: "2^{−1} = 1 ÷ 2 = **1/2**" },
      { k: "texte", texte: "2^{−2} = 1/2 ÷ 2 = **1/4**" },
    ],
  }),
  fixe({
    k: "trous",
    titre: "À toi de descendre sous zéro",
    phrase: ["3^0 = 1, puis 3^{−1} = ", ", puis 3^{−2} = ", ""],
    mots: ["1/9", "−3", "1/3"],
    attendus: ["1/3", "1/9"],
    pieges: { "−3": "On divise par 3 à chaque marche : 1 ÷ 3 est petit, mais positif.", "1/3": MARCHE, "1/9": MARCHE },
    explication: "1 ÷ 3 = 1/3, puis 1/3 ÷ 3 = 1/9.",
    indice: "Quand l'exposant perd 1, on divise par 3.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "L'exposant négatif",
    bulle: "Le signe moins de l'exposant veut dire « **1 divisé par** ».",
    corps: [{ k: "texte", texte: "Pour tout nombre a non nul, ==a^{−n} est égal à 1/a^n==." }],
  }),
  fixe({
    k: "qcm",
    enonce: "Complète",
    phrase: "5^{−2} est égal à ___",
    options: [
      { texte: "−5^2", pourquoi: "Le signe moins est dans l'exposant : il ne rend pas le résultat négatif." },
      { texte: "5^2", pourquoi: "Tu as oublié le signe moins : il veut dire 1 divisé par 5^2." },
      { texte: "1/5^2" },
      { texte: "1/(5 × 2)", pourquoi: "L'exposant compte les facteurs : 5^2 = 5 × 5, et non 5 × 2." },
    ],
    bonne: 2,
    explication: "5^{−2}, c'est 1 divisé par 5^2.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "Trois exemples",
    bulle: "D'abord la puissance, puis **1 divisé par** le résultat.",
    corps: [
      { k: "texte", texte: "2^{−3} = 1/2^3 = **1/8**" },
      { k: "texte", texte: "10^{−2} = 1/10^2 = **1/100**" },
      { k: "texte", texte: "7^{−1} = **1/7** : c'est l'==inverse== de 7." },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Complète la fraction",
    phrase: ["4^{−2} = 1/", ""],
    attendu: 16,
    pieges: { "8": "8, c'est 4 × 2. Ici, 4^2 = 4 × 4.", "6": "6, c'est 4 + 2. Une puissance est une multiplication répétée." },
    explication: "4^{−2} = 1/4^2 = 1/16.",
    indice: "Calcule 4^2 : c'est le nombre sous la barre.",
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 6^{−2} ?" },
      { qui: "gribouille", texte: "Il y a un signe moins, donc 6^{−2} = −36 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut 6^{−2} ?",
        options: ["−36", "1/36", "−12"],
        bonne: 1,
        ok: "Oui ! Le signe moins de l'exposant veut dire 1 divisé par 6^2.",
        ko: "Calcule 6^2, puis 1 divisé par le résultat.",
        kos: ["1 ÷ 36 est un nombre positif. Le signe moins n'est que dans l'exposant.", "", "On ne multiplie pas 6 par −2. Calcule 6^2, puis 1 divisé par le résultat."],
      },
      { qui: "gribouille", texte: "Une feuille peut être minuscule, mais jamais négative. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Petit, mais positif",
    bulle: "Plus on remonte le temps, plus la feuille est petite. Mais elle n'est **jamais négative** !",
    corps: [
      { k: "texte", texte: "2^{−1} = **1/2**" },
      { k: "texte", texte: "2^{−2} = **1/4**" },
      { k: "texte", texte: "2^{−3} = **1/8**" },
      { k: "texte", texte: "Le résultat se rapproche de 0, sans devenir négatif." },
    ],
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    grille: true,
    options: [{ texte: "3^{−2}", pourquoi: VAUT }, { texte: "−9" }, { texte: "1/3^2", pourquoi: VAUT }, { texte: "1/9", pourquoi: VAUT }],
    bonne: 1,
    explication: "−9 est négatif, alors que les trois autres valent 1/9.",
  }),
  fixe({
    k: "monologue",
    bulles: ["Quand l'exposant perd 1, on **divise par la base**. Même sous zéro !", "Le signe moins de l'exposant veut dire **1 divisé par**.", "Diviser 1 par un nombre positif donne toujours un nombre **positif**."],
    suite: {
      question: "Pourquoi 2^{−3} n'est-il pas un nombre négatif ?",
      criteres: [
        { ok: "Tu dis que le signe moins veut dire « 1 divisé par »", manque: "Dis ce que veut dire le signe moins de l'exposant", re: "divis|inverse|fraction|1 ?[/÷:]|(1|un) sur" },
        { ok: "Tu donnes 1/2^3 ou 1/8", manque: "Donne la valeur : 1/2^3 ou 1/8", re: "1 ?[/÷:] ?(8|2)|huitieme|(1|un) (sur|divise par) (8|huit|2|deux)" },
        { ok: "Tu conclus que le résultat est positif", manque: "Conclus : le résultat est positif", re: "positi|pas (un nombre |un resultat )?negati|jamais negati|(plus grand que|superieur a) (0|zero)" },
      ],
      suggestion: "2^{−3}, c'est 1 divisé par 2^3, donc 1/8. En divisant 1 par 8, on obtient un nombre positif.",
      erreur: "[−-] ?(8|6)(?!\\d)|(resultat|nombre|reponse) (est )?negati",
    },
  }),
  fixe({
    k: "bilan",
    points: ["a^{−n} est égal à 1/a^n, pour tout nombre a non nul.", "a^{−1} est égal à 1/a : c'est l'**inverse** de a.", "Le signe moins de l'exposant ne rend pas le résultat négatif.", "2^{−3} vaut **1/8**, et non −8."],
  }),
];

export const N3: Notion = {
  id: "N3",
  titre: "Les exposants négatifs",
  ami: "rainette",
  reverberes: [
    {
      type: "cours",
      titre: "Avant le premier jour",
      resume: "Que se passe-t-il quand l'exposant passe sous zéro ? La feuille de Rainette donne la réponse.",
      accroche: "On a remonté le temps jusqu'au départ. Et si on allait encore avant ?",
      puces: ["12 étapes", "6 défis", "≈ 10 min"],
      etapes: cours,
    },
    {
      type: "exercices",
      titre: "Du signe moins à la fraction",
      resume: "Passer de l'exposant négatif à la fraction, et retour.",
      accroche: "Un signe moins dans l'exposant ? Je sais quoi en faire !",
      puces: ["8 défis", "≈ 6 min"],
      etapes: [
        g("N3-G1", "qcm"),
        g("N3-G2", "qcm"),
        g("N3-G7", "trous"),
        g("N3-G3", "nombre"),
        g("N3-G5", "vraiFaux"),
        g("N3-G8", "dialogue"),
        g("N3-G9", "qcm"),
        g("N3-G6", "qcm"),
        fixe({ k: "bilan", points: ["a^{−n} s'écrit 1/a^n.", "Quand l'exposant perd 1, on divise par a.", "On calcule a^n, puis on écrit 1 divisé par le résultat."] }),
      ],
    },
    {
      type: "exercices",
      titre: "Tout petit, mais positif",
      resume: "Calculer avec des exposants négatifs, puis comparer et ranger les résultats.",
      accroche: "Plus on remonte le temps, plus la feuille est petite. On compare ?",
      puces: ["8 défis", "≈ 8 min"],
      etapes: [
        g("N3-G4", "qcm"),
        g("N3-G3", "nombre"),
        g("N3-G3", "nombre"),
        g("N3-G11", "qcm"),
        g("N3-G10", "ordre"),
        g("N3-G9", "qcm"),
        g("N3-P1", "qcm"),
        g("N3-G11", "qcm"),
        fixe({ k: "bilan", points: ["a^{−n} est positif quand a est positif.", "Si a est plus grand que 1, a^{−n} est plus petit que 1.", "Si a est plus grand que 1, plus l'exposant est petit, plus le résultat est petit."] }),
      ],
    },
    rappel(
      "Quelques défis sur les puissances et sur les exposants 1 et 0.",
      [g("G2", "qcm"), g("N2-G4", "vraiFaux"), g("G7", "nombre"), g("N2-G3", "nombre"), g("G8", "nombre"), g("N2-G8", "ordre")],
      ["Pour n entier au moins égal à 2, a^n est le produit de n facteurs égaux à a.", "a^1 est égal à a : un seul facteur.", "a^0 est égal à 1, pour tout nombre a non nul."],
    ),
    dm([
      g("G7", "nombre"),
      g("G11", "ordre"),
      g(["P3", "P4"], "probleme"),
      g("N2-G1", "nombre"),
      g("N2-G2", "nombre"),
      g("N2-G4", "vraiFaux"),
      g("N3-G7", "trous"),
      g("N3-G3", "nombre"),
      g("N3-P1", "qcm"),
      g("N3-G4", "ouverte"),
    ]),
    {
      type: "controle",
      titre: "Contrôle sur 10",
      resume: "Dix questions d'une traite, sans aide. La correction vient à la fin.",
      accroche: "Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début.",
      puces: ["10 questions", "d'une seule fois"],
      etapes: [
        g("N3-G1", "qcm"),
        g("N3-G2", "qcm"),
        g("N3-G3", "nombre"),
        g("N3-G5", "vraiFaux"),
        g("N3-G7", "trous"),
        g("N3-G9", "qcm"),
        g("N3-G3", "nombre"),
        g("N3-G11", "qcm"),
        g("N3-G10", "ordre"),
        g("N3-P1", "qcm"),
      ],
    },
  ],
};
