import type { Lecon, QuestionExamen } from "../types";

// MATH · 3ème · Divisibilité et nombres premiers · « Rechercher des diviseurs ».
// Contenu provisoire, à faire relire par un enseignant.

const histoireNoisette: Lecon = {
  id: "math/3ème/0/0/0",
  type: "histoire",
  titre: "Les boîtes de Noisette",
  resume: "Noisette range ses noisettes dans des boîtes. Gribouille veut comprendre comment elle fait.",
  accroche: "Salut, moi c'est Gribouille ! On va voir Noisette ?",
  ami: "noisette",
  puces: ["4 étapes", "2 défis", "≈ 3 min"],
  etapes: [
    {
      k: "dialogue",
      interactif: false,
      titre: "Les noisettes de Noisette",
      invitation: "Gribouille arrive chez Noisette, et se pose déjà plein de questions… Touche « Lire l'histoire ».",
      repliques: [
        { qui: "gribouille", texte: "Oh là là, Noisette ! C'est quoi, ce gros tas de noisettes ?" },
        { qui: "prof", texte: "Mes provisions pour l'hiver : 36 noisettes ! Je les range dans des boîtes, avec autant de noisettes dans chaque boîte." },
        { qui: "gribouille", texte: "Et il te faut combien de boîtes ?" },
        { qui: "prof", texte: "Essaie avec 4 boîtes, pour voir." },
        { qui: "gribouille", texte: "4 boîtes de 9… ça tombe pile !", humeur: "contente" },
        { qui: "gribouille", texte: "Et avec 5 boîtes ? 5 boîtes de 7… zut, il reste 1 noisette toute seule !", humeur: "oups" },
        { qui: "prof", texte: "C'est normal : 36 ÷ 5 ne tombe pas juste. On dit que 5 n'est **pas un diviseur** de 36." },
        { qui: "gribouille", texte: "Alors comment tu fais pour connaître tous les nombres de boîtes qui marchent ?", humeur: "pensive" },
        { qui: "prof", texte: "Ce sont les **diviseurs** de 36 ! Je vais t'apprendre à les trouver tous.", humeur: "contente" },
      ],
    },
    {
      k: "qcm",
      enonce: "36 noisettes dans 4 boîtes : combien dans chaque boîte ?",
      grille: true,
      options: [
        { texte: "8", pourquoi: "4 × 8 = 32 : il resterait 4 noisettes." },
        { texte: "9" },
        { texte: "6", pourquoi: "4 × 6 = 24 : il en resterait beaucoup !" },
        { texte: "12", pourquoi: "4 × 12 = 48 : il n'y a pas assez de noisettes." },
      ],
      bonne: 1,
      explication: "36 ÷ 4 = 9 reste 0 : 9 noisettes par boîte, ça tombe pile.",
    },
    {
      k: "qcm",
      enonce: "Et avec 5 boîtes ?",
      contexte: "36 ÷ 5 = 7 reste 1",
      options: [
        { texte: "Ça tombe pile", pourquoi: "5 × 7 = 35 : il manque 1 pour faire 36. Une noisette reste toute seule." },
        { texte: "Il reste une noisette" },
      ],
      bonne: 1,
      explication: "Le reste vaut 1 : 5 n'est pas un diviseur de 36.",
    },
    {
      k: "bilan",
      points: [
        "Ranger en paquets égaux sans rien laisser, c'est **diviser** et tomber juste.",
        "4 boîtes marchent pour 36 : 36 ÷ 4 = 9 reste 0.",
        "5 boîtes ne marchent pas : 36 ÷ 5 = 7 reste 1.",
        "Les nombres de boîtes qui marchent sont les **diviseurs** de 36.",
      ],
    },
  ],
};

const coursDiviseurs: Lecon = {
  id: "math/3ème/0/0/1",
  type: "cours",
  titre: "Rechercher des diviseurs",
  resume: "Ranger des lucioles, découvrir les diviseurs, puis une astuce pour tous les trouver.",
  accroche: "Noisette va tout nous expliquer. On allume ce réverbère ensemble ?",
  ami: "noisette",
  puces: ["7 étapes", "3 défis", "≈ 5 min"],
  etapes: [
    {
      k: "carte",
      tag: "NOTION",
      titre: "",
      bulle: "J'ai invité **12 lucioles**. Je veux les ranger en rangées égales, sans laisser personne de côté !",
      corps: [
        { k: "lucioles", total: 12, parRangee: 4, legende: "3 rangées de 4 · personne de côté", calcul: "12 ÷ 3 = 4 reste 0" },
        { k: "texte", texte: "Quand la division **tombe juste** (reste 0), on dit que **3** est un ==diviseur== de **12**." },
      ],
    },
    {
      k: "carte",
      tag: "EXEMPLE",
      titre: "Et en rangées de 5 ?",
      bulle: "Oups, 2 lucioles restent seules ! Donc 5 n'est pas un diviseur de 12.",
      bulleApres: true,
      corps: [
        { k: "lucioles", total: 12, parRangee: 5, legende: "2 rangées de 5 · 2 lucioles seules", calcul: "12 ÷ 5 = 2 reste **2**" },
        { k: "rangements", ok: [1, 2, 3, 4, 6, 12], ko: [5], n: 12 },
      ],
    },
    {
      k: "qcm",
      enonce: "Quel est le mot juste ?",
      contexte: "12 ÷ 3 = 4 reste 0",
      phrase: "3 est ___ de 12.",
      options: [
        { texte: "un quotient", pourquoi: "Le quotient, c'est le résultat de la division : ici 4. Le mot cherché parle de 3." },
        { texte: "un diviseur" },
        { texte: "un multiple", pourquoi: "C'est l'inverse : 12 est un multiple de 3. Et 3, lui, est un… ?" },
        { texte: "un reste", pourquoi: "Le reste vaut 0 ici : ce n'est pas 3." },
      ],
      bonne: 1,
      explication: "12 ÷ 3 tombe juste : 3 est un diviseur de 12.",
    },
    {
      k: "trous",
      titre: "Remets les mots à leur place",
      bulle: "Petit piège : même idée, mais dans les deux sens !",
      contexte: "20 ÷ 4 = 5 reste 0, donc…",
      phrase: ["4 est un", "de 20, et 20 est un", "de 4."],
      mots: ["multiple", "diviseur", "reste", "quotient"],
      attendus: ["diviseur", "multiple"],
      explication: "4 divise 20, donc 20 est un multiple de 4 : c'est la même idée, à l'envers.",
      indice: "Le plus petit nombre divise le plus grand ; le plus grand est un multiple du plus petit.",
    },
    {
      k: "carte",
      tag: "MÉTHODE",
      titre: "L'astuce des paires",
      bulle: "Pour trouver **tous** les diviseurs de 36, je les cherche **deux par deux** !",
      corps: [{ k: "paires", n: 36 }],
    },
    {
      k: "qcm",
      enonce: "Trouve l'intrus : lequel n'est **pas** un diviseur de 36 ?",
      grille: true,
      options: [
        { texte: "4", pourquoi: "36 ÷ 4 = 9 reste 0 : 4 est bien un diviseur de 36." },
        { texte: "8" },
        { texte: "9", pourquoi: "36 ÷ 9 = 4 reste 0 : 9 est bien un diviseur de 36." },
        { texte: "12", pourquoi: "36 ÷ 12 = 3 reste 0 : 12 est bien un diviseur de 36." },
      ],
      bonne: 1,
      explication: "36 ÷ 8 = 4 reste 4 : 4 lucioles resteraient seules.",
    },
    {
      k: "bilan",
      points: [
        "**a** divise **b** quand b ÷ a tombe juste (reste 0).",
        "3 est **un diviseur** de 12, et 12 est **un multiple** de 3.",
        "On cherche les diviseurs **par paires** : 36 = 1 × 36 = 2 × 18…",
        "On s'arrête quand les deux nombres **se rejoignent**.",
      ],
    },
  ],
};

const exercicesDiviseurs: Lecon = {
  id: "math/3ème/0/0/2",
  type: "exercices",
  titre: "Aide Gribouille à trouver les diviseurs",
  resume: "Un dialogue où tu aides Gribouille, des défis variés, et Noisette qui fait le point.",
  accroche: "Noisette veut me tester… Tu m'aides ?",
  ami: "noisette",
  puces: ["7 étapes", "4 défis", "1 question ouverte"],
  etapes: [
    {
      k: "dialogue",
      interactif: true,
      titre: "Aide Gribouille",
      invitation: "Noisette pose une question à Gribouille, qui va avoir besoin de toi !",
      repliques: [
        { qui: "prof", texte: "J'ai maintenant 24 noisettes. À toi, Gribouille : trouve-moi les diviseurs de 24, deux par deux !" },
        { qui: "gribouille", texte: "Je commence : 1 × 24 et 2 × 12 !", humeur: "contente" },
        { qui: "prof", texte: "Bravo ! Et ensuite, avec 3 ?" },
        { qui: "gribouille", texte: "3 × … euh… je ne sais plus !", humeur: "pensive" },
        { qui: "question", texte: "Aide Gribouille : 24 = 3 × ?", options: ["6", "8", "9"], bonne: 1, ok: "Oui ! 3 × 8 = 24 : 3 et 8 sont des diviseurs de 24.", ko: "Pas tout à fait : calcule 24 ÷ 3." },
        { qui: "gribouille", texte: "Merci ! Et 4 × 6 = 24, ça je le sais. Mais 5, alors ?", humeur: "contente" },
        {
          qui: "question",
          texte: "5 divise-t-il 24 ?",
          options: ["Oui", "Non"],
          bonne: 1,
          ok: "Exact : 24 ÷ 5 = 4 reste 4. Ça ne tombe pas juste.",
          ko: "Regarde : 5 × 4 = 20 et 5 × 5 = 25. On ne tombe jamais sur 24.",
        },
        { qui: "gribouille", texte: "Après 4 × 6, je continue avec 6 ?", humeur: "pensive" },
        { qui: "prof", texte: "Non : 6 est déjà dans la paire 4 × 6. Les paires se rejoignent, tu as tout ! **1, 2, 3, 4, 6, 8, 12 et 24.**", humeur: "contente" },
      ],
    },
    {
      k: "qcm",
      enonce: "Vrai ou faux : « 6 est un diviseur de 24 »",
      options: [{ texte: "Vrai" }, { texte: "Faux", pourquoi: "Calcule 24 ÷ 6 : ça tombe juste ?" }],
      bonne: 0,
      explication: "24 ÷ 6 = 4 reste 0 : 6 est bien un diviseur de 24.",
    },
    {
      k: "saisie",
      contexte: "21 ÷ 7 = 3 reste 0",
      phrase: ["7 est un", "de 21."],
      attendu: "diviseur",
      confusions: {
        multiple: "C'est l'inverse ! 21 est un multiple de 7. Et 7, lui, est un… ?",
        quotient: "Le quotient, c'est 3, le résultat de la division. Et 7, lui, est un… ?",
      },
      explication: "21 ÷ 7 tombe juste : 7 est un diviseur de 21.",
    },
    {
      k: "monologue",
      bulles: [
        "Petite pause ! On fait le point, toi et moi.",
        "Un **diviseur**, c'est un nombre qui fait tomber la division **juste** : le reste vaut 0.",
        "Et si 3 divise 12, alors 12 est un **multiple** de 3. C'est la même idée, à l'envers.",
      ],
      suite: {
        question: "C'est quoi, un diviseur ?",
        criteres: [
          { ok: "Tu parles de division", manque: "Parle de la division", re: "divis|partag" },
          { ok: "Tu dis que ça tombe juste", manque: "Dis que ça tombe juste (le reste vaut 0)", re: "reste|rond|juste|pile|zero|tombe|exact" },
          { ok: "Tu donnes un exemple avec des nombres", manque: "Il manque un exemple avec des nombres", re: "\\d" },
        ],
        suggestion: "Un diviseur de 12, c'est un nombre comme 3 : 12 ÷ 3 = 4 et le reste vaut 0.",
      },
    },
    {
      k: "trous",
      titre: "Complète avec les paires de 18",
      bulle: "Pense aux paires !",
      phrase: ["18 = 1 × 18 = 2 ×", "= 3 ×", "."],
      mots: ["9", "6", "5", "4"],
      attendus: ["9", "6"],
      explication: "Les diviseurs de 18 sont 1, 2, 3, 6, 9 et 18.",
      indice: "Calcule 18 ÷ 2 puis 18 ÷ 3.",
    },
    {
      k: "qcm",
      enonce: "Lequel est un diviseur de 24 ?",
      grille: true,
      options: [
        { texte: "5", pourquoi: "24 ÷ 5 = 4 reste 4." },
        { texte: "7", pourquoi: "24 ÷ 7 = 3 reste 3." },
        { texte: "8" },
        { texte: "10", pourquoi: "24 ÷ 10 = 2 reste 4." },
      ],
      bonne: 2,
      explication: "24 ÷ 8 = 3 reste 0 : 8 est un diviseur de 24.",
    },
    {
      k: "bilan",
      points: [
        "Pour savoir si a divise b, on calcule b ÷ a : le reste doit valoir 0.",
        "Les diviseurs de 24 : 1, 2, 3, 4, 6, 8, 12 et 24.",
        "On les trouve **par paires** : 1 × 24, 2 × 12, 3 × 8, 4 × 6.",
        "**Diviseur** et **multiple** : la même idée, dans les deux sens.",
      ],
    },
  ],
};

export const LECONS_DIVISEURS = [histoireNoisette, coursDiviseurs, exercicesDiviseurs];

const N = {
  diviseur: "Reconnaître un diviseur",
  lister: "Lister tous les diviseurs d'un nombre",
  crit25: "Critères de divisibilité par 2, 5 et 10",
  crit39: "Critères de divisibilité par 3 et par 9",
  premier: "Reconnaître un nombre premier",
  multiple: "Diviseur et multiple",
};

export const EXAMEN_DIVISIBILITE: QuestionExamen[] = [
  { enonce: "Combien de diviseurs a 54 ?", options: ["10", "8", "9", "7"], bonne: 1, notion: N.lister },
  { enonce: "Lequel est un diviseur de 45 ?", options: ["6", "9", "4", "7"], bonne: 1, notion: N.diviseur },
  { enonce: "Lequel n'est pas un diviseur de 36 ?", options: ["4", "9", "8", "12"], bonne: 2, notion: N.diviseur },
  { enonce: "Lequel est divisible par 3 ?", options: ["124", "215", "342", "401"], bonne: 2, notion: N.crit39 },
  { enonce: "Lequel est divisible par 9 ?", options: ["918", "812", "1 235", "604"], bonne: 0, notion: N.crit39 },
  { enonce: "Lequel est un nombre premier ?", options: ["21", "27", "29", "33"], bonne: 2, notion: N.premier },
  { enonce: "Lequel n'est pas premier ?", options: ["13", "17", "19", "51"], bonne: 3, notion: N.premier },
  { enonce: "Un nombre est divisible par 5 s'il se termine par…", options: ["0 ou 5", "5 seulement", "un chiffre pair", "0, 2 ou 5"], bonne: 0, notion: N.crit25 },
  { enonce: "Lequel est divisible par 2 ?", options: ["357", "1 001", "248", "75"], bonne: 2, notion: N.crit25 },
  { enonce: "Complète : 7 est un … de 35.", options: ["multiple", "diviseur", "quotient", "reste"], bonne: 1, notion: N.multiple },
  { enonce: "Complète : 48 est un … de 6.", options: ["diviseur", "multiple", "reste", "quotient"], bonne: 1, notion: N.multiple },
  { enonce: "Quels sont les diviseurs de 15 ?", options: ["1, 3, 5, 15", "1, 5, 15", "3, 5", "1, 2, 3, 5, 15"], bonne: 0, notion: N.lister },
  { enonce: "Combien de diviseurs a 12 ?", options: ["4", "5", "6", "8"], bonne: 2, notion: N.lister },
  { enonce: "Le plus petit nombre premier est…", options: ["0", "1", "2", "3"], bonne: 2, notion: N.premier },
  { enonce: "La somme des chiffres de 2 457 vaut 18. Donc 2 457 est divisible…", options: ["par 3 seulement", "par 9 seulement", "par 3 et par 9", "ni par 3 ni par 9"], bonne: 2, notion: N.crit39 },
  { enonce: "Lequel est divisible par 10 ?", options: ["105", "510", "1 001", "15"], bonne: 1, notion: N.crit25 },
  { enonce: "Quel est le reste de 50 ÷ 7 ?", options: ["0", "1", "3", "7"], bonne: 1, notion: N.diviseur },
  { enonce: "24 = 3 × …", options: ["6", "7", "8", "9"], bonne: 2, notion: N.lister },
  { enonce: "Un nombre premier a exactement…", options: ["1 diviseur", "2 diviseurs", "3 diviseurs", "aucun diviseur"], bonne: 1, notion: N.premier },
  { enonce: "Lequel est un multiple de 8 ?", options: ["36", "44", "56", "60"], bonne: 2, notion: N.multiple },
  { enonce: "Combien de diviseurs a 17 ?", options: ["1", "2", "3", "17"], bonne: 1, notion: N.premier },
  { enonce: "Lequel divise à la fois 12 et 18 ?", options: ["4", "6", "9", "12"], bonne: 1, notion: N.diviseur },
  { enonce: "Lequel est divisible par 3 mais pas par 9 ?", options: ["81", "27", "33", "18"], bonne: 2, notion: N.crit39 },
  { enonce: "Le nombre 1 est-il premier ?", options: ["Oui", "Non"], bonne: 1, notion: N.premier },
];
