import type { Lecon } from "../types";

// MATH · 3ème · Calcul littéral et identités remarquables · « Factoriser avec les identités remarquables ».

const identites: Lecon = {
  id: "math/3ème/7/1/0",
  type: "cours",
  titre: "Factoriser avec les identités remarquables",
  resume: "Le double produit, les trois identités, puis des factorisations écrites étape par étape.",
  accroche: "Bruno construit un radeau. J'ai plein de questions !",
  ami: "bruno",
  tuile: "calculs",
  puces: ["11 étapes", "2 calculs guidés", "≈ 12 min"],
  etapes: [
    {
      k: "dialogue",
      interactif: false,
      titre: "Le radeau de Bruno",
      invitation: "Gribouille arrive sur le chantier de Bruno… Touche « Lire l'histoire ».",
      repliques: [
        { qui: "gribouille", texte: "Bruno ! Qu'est-ce que tu construis ?" },
        { qui: "prof", texte: "Un radeau carré. Son côté mesurait x mètres, mais il était trop petit : j'ai ajouté 3 mètres." },
        { qui: "gribouille", texte: "Son côté mesure donc x + 3. Et son aire ?" },
        { qui: "prof", texte: "Elle vaut (x + 3)²." },
        { qui: "gribouille", texte: "Facile : (x + 3)² = x² + 3² = x² + 9 ! Non ?", humeur: "contente" },
        { qui: "prof", texte: "Attention ! Regarde mon radeau : il y a le carré x², le petit carré 9… et deux rectangles !" },
        { qui: "gribouille", texte: "Oh ! Deux bandes de 3 sur x… j'avais oublié 3x + 3x !", humeur: "oups" },
        { qui: "prof", texte: "C'est le **double produit**. (x + 3)² = x² + 6x + 9.", humeur: "contente" },
        { qui: "prof", texte: "Je vais te montrer les trois **identités remarquables**, et comment s'en servir pour **factoriser**." },
      ],
    },
    {
      k: "carte",
      tag: "NOTION",
      titre: "Le carré de Bruno",
      bulle: "Les deux rectangles, c'est le **double produit** : 2 × x × 3 = 6x. Ne l'oublie jamais !",
      bulleApres: true,
      corps: [{ k: "carre-binome" }],
    },
    {
      k: "carte",
      tag: "NOTION",
      titre: "Les trois identités remarquables",
      bulle: "Elles marchent dans les **deux sens**. Pour factoriser, on les lit de droite à gauche.",
      bulleApres: true,
      corps: [{ k: "identites" }],
    },
    {
      k: "qcm",
      enonce: "Développe (x + 3)²",
      phrase: "(x + 3)² = ___",
      options: [
        { texte: "x² + 9", pourquoi: "Tu as oublié le double produit : 2 × x × 3 = 6x." },
        { texte: "x² + 6x + 9" },
        { texte: "x² + 3x + 9", pourquoi: "Il y a deux rectangles de 3x : le double produit vaut 6x." },
      ],
      bonne: 1,
      explication: "(x + 3)² = x² + 2 × x × 3 + 3² = x² + 6x + 9.",
    },
    {
      k: "dialogue",
      interactif: true,
      titre: "Aide Gribouille",
      invitation: "Bruno sort son carnet et interroge Gribouille, qui va avoir besoin de toi !",
      repliques: [
        { qui: "prof", texte: "Dans mon carnet, j'ai noté 9x² − 25. À toi de la factoriser, Gribouille !" },
        { qui: "gribouille", texte: "Euh… je ne vois aucun facteur commun !" },
        { qui: "prof", texte: "Factoriser, c'est écrire sous forme de **produit**. Regarde bien : 9x², c'est un carré ?" },
        { qui: "question", texte: "Aide Gribouille : 9x² est le carré de…", options: ["3x", "9x", "4,5x"], bonne: 0, ok: "Oui : (3x)² = 9x².", ko: "Vérifie : (9x)² = 81x². Cherche ce qui, au carré, donne 9x²." },
        { qui: "gribouille", texte: "Et 25 = 5². Donc 9x² − 25 = (3x)² − 5² !", humeur: "contente" },
        {
          qui: "question",
          texte: "Quelle identité reconnais-tu ?",
          options: ["(a + b)²", "(a − b)²", "a² − b²"],
          bonne: 2,
          ok: "Exact : une différence de deux carrés, a² − b² = (a − b)(a + b).",
          ko: "Il n'y a que deux termes, séparés par un moins : c'est une différence de deux carrés.",
        },
        { qui: "gribouille", texte: "Alors 9x² − 25 = (3x − 5)(3x + 5) ?" },
        { qui: "prof", texte: "Bravo Gribouille ! Et maintenant, on l'écrit ligne par ligne." },
      ],
    },
    { k: "calcul", exo: "diff-carres" },
    { k: "calcul", exo: "piege-signe" },
    {
      k: "saisie",
      contexte: "Identité n°3 : a² − b² = (a − b)(a + b)",
      phrase: ["a² − b² est une", "de deux carrés."],
      attendu: "différence",
      confusions: {
        somme: "Attention au signe : a² − b², c'est une soustraction.",
        produit: "(a − b)(a + b) est un produit, mais a² − b², lui, est une… ?",
      },
      explication: "a² − b² est une différence de deux carrés.",
    },
    {
      k: "monologue",
      bulles: [
        "Petite pause ! On fait le point.",
        "**Développer**, c'est transformer un produit en somme : (x + 3)² = x² + 6x + 9.",
        "**Factoriser**, c'est l'inverse : transformer une somme en produit. On lit alors les identités de droite à gauche.",
      ],
    },
    {
      k: "ouverte",
      question: "Quelle différence entre développer et factoriser ?",
      criteres: [
        { ok: "Tu parles de produit", manque: "Parle de produit", re: "produit|multipli|facteur" },
        { ok: "Tu dis ce qu'on obtient en développant (une somme)", manque: "Dis ce qu'on obtient en développant (une somme)", re: "somme|addition" },
        { ok: "Tu donnes un exemple", manque: "Ajoute un exemple, comme (x + 3)²", re: "\\d|\\(|x²|x ?[+-]" },
      ],
      suggestion: "Développer, c'est transformer un produit en somme ; factoriser, c'est transformer une somme en produit. Exemple : x² + 6x + 9 = (x + 3)².",
    },
    {
      k: "bilan",
      points: [
        "(a + b)² = a² + **2ab** + b² : n'oublie pas le double produit.",
        "(a − b)² = a² − 2ab + b² et (a − b)(a + b) = a² − b².",
        "**Développer** : produit → somme. **Factoriser** : somme → produit.",
        "Écris les étapes : d'abord les carrés visibles, puis l'identité.",
      ],
    },
  ],
};

export const LECONS_IDENTITES = [identites];
