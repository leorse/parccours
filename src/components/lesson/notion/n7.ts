import { controle, cours, dm, exercices, fixe, g, rappel } from "./fabrique";
import type { Notion } from "./types";

// MATH · 3ème · Calculs numériques · Notion N7 « la puissance d'une puissance ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N7-puissance-de-puissance.md
// Contenu provisoire, à faire relire par un enseignant.

const VAUT = "Celle-ci vaut bien 2^6. Cherche celle qui vaut autre chose.";
const SENS = "Un produit met les facteurs bout à bout. Les parenthèses font des paquets.";

const etapes = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "Des paquets de trois jours",
    repliques: [
      { qui: "gribouille", texte: "Rainette, tu ne comptes plus tes nénuphars chaque jour ?" },
      { qui: "prof", texte: "Non, tous les 3 jours. En 3 jours, leur nombre est multiplié par 2^3." },
      { qui: "gribouille", texte: "Et après 4 paquets de 3 jours ?" },
      { qui: "prof", texte: "On multiplie 4 fois par 2^3 : cela s'écrit (2^3)^4." },
      { qui: "gribouille", texte: "Une puissance dans une puissance ? J'ai la tête qui tourne…", humeur: "oups" },
      { qui: "prof", texte: "4 paquets de 3 jours, ça fait 12 jours. C'est la **puissance d'une puissance** !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On déplie",
    bulle: "**4 paquets** de 3 facteurs.",
    corps: [
      { k: "texte", texte: "(2^3)^4 = 2^3 × 2^3 × 2^3 × 2^3" },
      { k: "texte", texte: "3 + 3 + 3 + 3 = 12 facteurs" },
      { k: "texte", texte: "(2^3)^4 = **2^{12}**" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Trouve l'exposant",
    phrase: ["(5^2)^3 = 5", ""],
    exposant: true,
    attendu: 6,
    pieges: { "5": "5, c'est 2 + 3 : ce serait pour 5^2 × 5^3. Ici, il y a 3 paquets de 2 facteurs.", "8": "8, c'est 2^3. On multiplie les exposants : 2 × 3." },
    explication: "3 paquets de 2 facteurs : 6 facteurs.",
    indice: "5^2 est répété 3 fois.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "On multiplie les exposants",
    bulle: "C'est **n paquets** de m facteurs.",
    corps: [{ k: "texte", texte: "==(a^{m})^n est égal à a^{m×n}==." }, { k: "texte", texte: "Les exposants sont des nombres entiers." }],
  }),
  fixe({
    k: "qcm",
    enonce: "(10^2)^5 = ?",
    options: [
      { texte: "10^7", pourquoi: "2 + 5, ce serait pour 10^2 × 10^5. Ici, il y a 5 paquets de 2." },
      { texte: "10^{32}", pourquoi: "32, c'est 2^5. On multiplie les exposants : 2 × 5." },
      { texte: "10^{10}" },
    ],
    bonne: 2,
    explication: "5 paquets de 2 facteurs : 10 facteurs.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "Deux cas à connaître",
    bulle: "La règle marche aussi avec un exposant **négatif** dans la parenthèse.",
    corps: [
      { k: "texte", texte: "(3^{−2})^3 = **3^{−6}**, car (−2) × 3 = −6" },
      { k: "texte", texte: "(7^4)^1 = **7^4** : un seul paquet" },
    ],
  }),
  fixe({
    k: "trous",
    titre: "Additionner ou multiplier ?",
    phrase: ["2^3 × 2^4 = 2", " et (2^3)^4 = 2", ""],
    mots: ["12", "34", "7"],
    attendus: ["7", "12"],
    exposants: [0, 1],
    pieges: { "34": "On ne colle pas les exposants : on les additionne ou on les multiplie.", "7": SENS, "12": SENS },
    explication: "Produit : 3 + 4 = 7. Puissance de puissance : 3 × 4 = 12.",
    indice: SENS,
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut (4^3)^5 ?" },
      { qui: "gribouille", texte: "3 + 5 = 8, donc 4^8 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut (4^3)^5 ?",
        options: ["4^{15}", "4^8", "4^{35}"],
        bonne: 0,
        ok: "Oui ! 5 paquets de 3 facteurs : 15 facteurs.",
        ko: "Compte les paquets.",
        kos: ["", "Écris 4^3 cinq fois : 3 + 3 + 3 + 3 + 3 = 15.", "On ne colle pas les exposants. Compte les paquets : 5 paquets de 3."],
      },
      { qui: "gribouille", texte: "Des paquets, ça se multiplie. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "MÉTHODE",
    titre: "Quelle règle choisir ?",
    bulle: "Un doute ? **Écris les facteurs** et compte-les.",
    corps: [
      { k: "texte", texte: "a^{m} × a^n : on **additionne** les exposants." },
      { k: "texte", texte: "a^{m} / a^n : on **soustrait** les exposants." },
      { k: "texte", texte: "(a^{m})^n : on **multiplie** les exposants." },
      { k: "texte", texte: "Deux règles à la suite ? On avance **pas à pas** : (2^3)^4 × 2^2 = 2^{12} × 2^2 = **2^{14}**" },
    ],
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    grille: true,
    options: [{ texte: "2^3 × 2^2" }, { texte: "(2^3)^2", pourquoi: VAUT }, { texte: "(2^2)^3", pourquoi: VAUT }, { texte: "2^6", pourquoi: VAUT }],
    bonne: 0,
    explication: "3 + 2 = 5 : celle-ci vaut 2^5, les autres 2^6.",
  }),
  fixe({
    k: "monologue",
    bulles: ["(a^{m})^n, c'est la puissance a^{m} **répétée n fois**.", "On a donc **n paquets de m facteurs**.", "Pour compter des paquets, on **multiplie** les exposants."],
    suite: {
      question: "Pourquoi (10^2)^5 est-il égal à 10^{10}, et pas à 10^7 ?",
      criteres: [
        { ok: "Tu dis que 10^2 est répété 5 fois", manque: "Dis combien de fois 10^2 est répété", re: "(5|cinq) (fois|paquets|groupes)|repet|paquet" },
        { ok: "Tu multiplies 2 par 5", manque: "Dis comment on obtient 10", re: "2 ?(×|x|\\*|fois) ?5|5 ?(×|x|\\*|fois|paquets de) ?2|multipli" },
        { ok: "Tu conclus à 10 facteurs", manque: "Conclus : combien de facteurs en tout ?", re: "(10|dix) facteurs|= ?10|(font?|donne|obtient) (10|dix)|10 ?\\^ ?10|puissance 10" },
      ],
      suggestion: "(10^2)^5, c'est 10^2 répété 5 fois : 5 paquets de 2 facteurs, donc 10 facteurs. C'est 10^{10}.",
      erreur: "additionn\\w* (les|leurs) exposants|(?<![\\d^])(2 ?(\\+|plus) ?5|5 ?(\\+|plus) ?2)(?!\\d)",
    },
  }),
  fixe({ k: "bilan", points: ["(a^{m})^n est égal à a^{m×n} : on multiplie les exposants.", "Pour a^{m} × a^n, on additionne les exposants.", "Un doute ? On écrit les facteurs.", "(10^2)^5 vaut **10^{10}**, et non 10^7."] }),
];

export const N7: Notion = {
  id: "N7",
  titre: "La puissance d'une puissance",
  ami: "rainette",
  reverberes: [
    cours("Des paquets de trois jours", "Quand on répète une puissance, on multiplie les exposants.", "Rainette compte par paquets de trois jours. C'est plus rapide ?", etapes),
    exercices(
      "Des paquets de facteurs",
      "Calculer la puissance d'une puissance, choisir la bonne règle, puis en enchaîner deux.",
      "Des paquets dans des paquets… je sais les compter !",
      [g("N7-G1", "nombre"), g("N7-G2", "qcm"), g("N7-G5", "trous"), g("N7-G4", "dialogue"), g("N7-G6", "qcm"), g("N7-G7", "nombre"), g("N7-G9", "qcm"), g("EX-G1", "nombre"), g("EX-G2", "nombre"), g("N7-P1", "qcm")],
      ["Une puissance de puissance : on multiplie les exposants.", "Un produit : on additionne les exposants.", "Un quotient : on soustrait les exposants."],
    ),
    rappel(
      "Quelques défis sur les puissances de 10, les produits et les quotients.",
      [g("G7", "nombre"), g("N3-G4", "qcm"), g("N4-G4", "nombre"), g("N5-G1", "nombre"), g("N6-G1", "nombre"), g("N6-G3", "qcm")],
      ["a^{−n} est égal à 1/a^n.", "Même base : a^{m} × a^n est égal à a^{m+n}.", "Pour a non nul, a^{m} / a^n est égal à a^{m−n}."],
    ),
    dm([
      g(["P1", "P2"], "probleme"),
      g("N3-G7", "trous"),
      g("N4-G3", "qcm"),
      g("N5-G7", "nombre"),
      g("N5-G10", "nombre"),
      g("N6-G8", "nombre"),
      g("N7-G1", "nombre"),
      g("N7-G5", "trous"),
      g("N7-P1", "qcm"),
      g("N7-G2", "ouverte"),
    ]),
    controle([
      g("N7-G1", "nombre"),
      g("N7-G2", "qcm"),
      g("N7-G3", "vraiFaux"),
      g("N7-G5", "trous"),
      g("N7-G6", "qcm"),
      g("N7-G7", "nombre"),
      g("N7-G8", "qcm"),
      g("N7-G9", "qcm"),
      g("N7-G1", "nombre"),
      g("N7-P1", "qcm"),
    ]),
  ],
};
