import { controle, cours, dm, exercices, fixe, g, rappel } from "./fabrique";
import type { Notion } from "./types";

// MATH · 3ème · Calculs numériques · Notion N5 « multiplier deux puissances de même base ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N5-produit-de-puissances.md
// Contenu provisoire, à faire relire par un enseignant.

const etapes = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "Trois jours, puis quatre",
    repliques: [
      { qui: "gribouille", texte: "Rainette, après 3 jours tu avais 2^3 nénuphars. Et maintenant ?" },
      { qui: "prof", texte: "Ils ont encore doublé pendant 4 jours." },
      { qui: "gribouille", texte: "Donc on multiplie encore par 2^4 ?" },
      { qui: "prof", texte: "Oui : 2^3 × 2^4. Combien de fois ont-ils doublé en tout ?" },
      { qui: "gribouille", texte: "Euh… 3 fois 4, ça fait 12 ?", humeur: "oups" },
      { qui: "prof", texte: "3 jours puis 4 jours, ça fait 7 jours ! C'est le secret du **produit de deux puissances**.", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On compte les facteurs",
    bulle: "On met tous les facteurs **bout à bout**.",
    corps: [
      { k: "texte", texte: "2^3 = 2 × 2 × 2 : **3 facteurs**" },
      { k: "texte", texte: "2^4 = 2 × 2 × 2 × 2 : **4 facteurs**" },
      { k: "texte", texte: "2^3 × 2^4 = 2 × 2 × 2 × 2 × 2 × 2 × 2 = **2^7**" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Trouve l'exposant",
    phrase: ["5^2 × 5^3 = 5", ""],
    exposant: true,
    attendu: 5,
    pieges: { "6": "6, c'est 2 × 3. Compte plutôt les facteurs : 2, puis encore 3." },
    explication: "2 facteurs puis 3 facteurs : 5 facteurs égaux à 5.",
    indice: "Compte tous les facteurs, bout à bout.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "On additionne les exposants",
    bulle: "La base, elle, **ne change pas**.",
    corps: [{ k: "texte", texte: "Même base : ==a^{m} × a^n est égal à a^{m+n}==." }, { k: "texte", texte: "Les exposants sont des nombres entiers." }],
  }),
  fixe({
    k: "qcm",
    enonce: "3^2 × 3^5 = ?",
    options: [
      { texte: "3^{10}", pourquoi: "On ne multiplie pas les exposants : 2 facteurs et 5 facteurs, ça fait 7." },
      { texte: "9^7", pourquoi: "On répète toujours le nombre 3 : la base reste 3." },
      { texte: "3^7" },
      { texte: "9^{10}", pourquoi: "La base reste 3, et les exposants s'additionnent." },
    ],
    bonne: 2,
    explication: "2 facteurs puis 5 facteurs : 7 facteurs égaux à 3.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "Deux cas à connaître",
    bulle: "Un nombre tout seul a l'**exposant 1**.",
    corps: [
      { k: "texte", texte: "4 × 4^3 = 4^1 × 4^3 = **4^4**" },
      { k: "texte", texte: "10^5 × 10^{−2} = **10^3**, car 5 + (−2) = 3" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Trouve l'exposant",
    phrase: ["7 × 7^4 = 7", ""],
    exposant: true,
    attendu: 5,
    pieges: { "4": "Le premier 7 compte aussi : 7 = 7^1." },
    explication: "7 = 7^1, donc 1 + 4 = 5 facteurs.",
    indice: "7 tout seul, c'est 7^1.",
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 3^2 × 3^4 ?" },
      { qui: "gribouille", texte: "3 × 3 = 9 et 2 + 4 = 6, donc 9^6 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut 3^2 × 3^4 ?",
        options: ["9^6", "3^6", "3^8"],
        bonne: 1,
        ok: "Oui ! Six facteurs égaux à 3.",
        ko: "Compte les facteurs égaux à 3.",
        kos: ["Chaque facteur est un 3, pas un 9. La base ne change pas.", "", "2 facteurs puis 4 facteurs : on additionne, on ne multiplie pas."],
      },
      { qui: "gribouille", texte: "On répète toujours 3, donc la base reste 3. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "Et pour une addition ?",
    bulle: "Il n'y a **pas de règle** pour l'addition : on calcule chaque puissance, puis on additionne.",
    corps: [
      { k: "texte", texte: "2^5 × 2^7 = **2^{12}**" },
      { k: "texte", texte: "2^5 + 2^7 = 32 + 128 = **160**" },
    ],
  }),
  fixe({
    k: "qcm",
    enonce: "2^3 + 2^4 = ?",
    grille: true,
    options: [
      { texte: "2^7", pourquoi: "2^7, c'est 2^3 × 2^4. Ici, c'est une addition : 8 + 16." },
      { texte: "2^{12}", pourquoi: "On ne multiplie pas les exposants. Calcule 2^3, puis 2^4, et additionne." },
      { texte: "4^7", pourquoi: "On n'additionne ni les bases ni les exposants. Calcule 8 + 16." },
      { texte: "24" },
    ],
    bonne: 3,
    explication: "8 + 16 = 24.",
  }),
  fixe({
    k: "monologue",
    bulles: ["Une puissance, c'est une multiplication répétée.", "Quand on multiplie a^{m} par a^n, on met **tous les facteurs bout à bout**.", "On **additionne** donc les exposants, et la base ne change pas."],
    suite: {
      question: "Pourquoi 3^2 × 3^5 est-il égal à 3^7, et pas à 3^{10} ?",
      criteres: [
        { ok: "Tu parles des facteurs, ou des multiplications", manque: "Parle des facteurs", re: "facteur|repet|multiplications|(?<!\\^)\\b(\\d|deux|trois|quatre|cinq|six) fois|(\\d) ?[x×*] ?\\2 ?[x×*]" },
        { ok: "Tu additionnes 2 et 5", manque: "Dis comment on obtient 7 à partir de 2 et 5", re: "2 ?(\\+|plus|et|puis) ?5|5 ?(\\+|plus|et|puis) ?2|addition|ajout|somme" },
        { ok: "Tu conclus à 7 facteurs égaux à 3", manque: "Conclus : combien de facteurs en tout ?", re: "7|sept" },
      ],
      suggestion: "3^2, c'est 2 facteurs 3, et 3^5, c'est 5 facteurs 3. En tout, 2 + 5 = 7 facteurs : 3^7.",
      erreur: "multipli\\w* (les|leurs) exposants|(?<![\\d^])(2 ?[x×*] ?5|5 ?[x×*] ?2)(?! ?\\^|\\d)",
    },
  }),
  fixe({ k: "bilan", points: ["Même base : a^{m} × a^n est égal à a^{m+n}.", "La base ne change pas, et a = a^1.", "3^2 × 3^5 vaut **3^7**, et non 3^{10} ni 9^7.", "Pour une addition, on calcule chaque puissance : 2^5 + 2^7 = 32 + 128 = **160**."] }),
];

export const N5: Notion = {
  id: "N5",
  titre: "Multiplier deux puissances de même base",
  ami: "rainette",
  reverberes: [
    cours("Trois jours, puis quatre", "Pour multiplier deux puissances de même base, on compte tous les facteurs.", "Les nénuphars ont encore doublé ! On recompte avec Rainette ?", etapes),
    exercices(
      "Tous les facteurs bout à bout",
      "Multiplier des puissances de même base, sans confondre avec une addition.",
      "Je compte tous les facteurs, et la base ne bouge pas !",
      [g("N5-G2", "qcm"), g("N5-G10", "nombre"), g("N5-G5", "nombre"), g("N5-G4", "dialogue"), g("N5-G6", "nombre"), g("N5-G7", "nombre"), g("N5-G9", "qcm"), g("N5-P1", "qcm")],
      ["Même base : on additionne les exposants.", "a tout seul, c'est a^1.", "La règle ne marche pas pour une addition : on calcule chaque puissance."],
    ),
    rappel(
      "Quelques défis sur les exposants nuls et négatifs, et sur les puissances de 10.",
      [g("G2", "trous"), g("N2-G1", "nombre"), g("N3-G2", "qcm"), g("N3-G3", "nombre"), g("N4-G1", "nombre"), g("N4-G2", "qcm")],
      ["a^1 est égal à a, et a^0 est égal à 1 si a n'est pas nul.", "a^{−n} est égal à 1/a^n.", "10^n s'écrit 1 suivi de n zéros."],
    ),
    dm([
      g("G9", "nombre"),
      g(["P3", "P4"], "probleme"),
      g("N2-G8", "ordre"),
      g("N3-G1", "qcm"),
      g("N4-G2", "qcm"),
      g("N4-G4", "nombre"),
      g("N5-G1", "nombre"),
      g("N5-G10", "nombre"),
      g("N5-P1", "qcm"),
      g("N5-G2", "ouverte"),
    ]),
    controle([
      g("N5-G1", "nombre"),
      g("N5-G2", "qcm"),
      g("N5-G3", "vraiFaux"),
      g("N5-G5", "nombre"),
      g("N5-G6", "nombre"),
      g("N5-G7", "nombre"),
      g("N5-G8", "qcm"),
      g("N5-G9", "qcm"),
      g("N5-G10", "nombre"),
      g("N5-P1", "qcm"),
    ]),
  ],
};
