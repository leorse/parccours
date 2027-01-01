import { controle, cours, dm, exercices, fixe, g, rappel } from "./fabrique";
import type { Notion } from "./types";

// MATH · 3ème · Calculs numériques · Notion N4 « les puissances de 10 en écriture décimale ».
// Spec : docs/cours/3eme/maths/calculs-numeriques/N4-puissances-de-10.md
// Contenu provisoire, à faire relire par un enseignant.

const VAUT = "Celle-ci vaut bien 0,01. Cherche celle qui vaut autre chose.";

const etapes = [
  fixe({
    k: "dialogue",
    interactif: false,
    titre: "La loupe à crans",
    repliques: [
      { qui: "gribouille", texte: "Rainette, c'est quoi cette drôle de loupe ?" },
      { qui: "prof", texte: "À chaque cran, elle montre une longueur 10 fois plus petite." },
      { qui: "gribouille", texte: "Je pars d'une tige de 1 mètre. Un cran : 0,1 mètre !" },
      { qui: "prof", texte: "Encore un cran : 0,01 mètre. C'est 1 centimètre, la taille d'un haricot sec." },
      { qui: "gribouille", texte: "Après six crans, je vais me perdre dans les zéros…", humeur: "oups" },
      { qui: "prof", texte: "Les **puissances de 10** comptent les crans à ta place.", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "Les grands nombres",
    bulle: "L'exposant donne le **nombre de zéros**.",
    corps: [
      { k: "texte", texte: "10^3 = **1 000**" },
      { k: "texte", texte: "10^2 = **100**" },
      { k: "texte", texte: "10^1 = **10**" },
      { k: "texte", texte: "10^0 = **1**" },
    ],
  }),
  fixe({
    k: "nombre",
    titre: "Calcule",
    phrase: ["10^5 = ", ""],
    attendu: 100000,
    pieges: { "50": "50, c'est 10 × 5. Ici, on multiplie cinq facteurs 10.", "10000": "Il manque un zéro : l'exposant est 5.", "1000000": "Il y a un zéro de trop : l'exposant est 5." },
    explication: "10^5 s'écrit 1 suivi de 5 zéros : 100 000.",
    indice: "L'exposant donne le nombre de zéros.",
  }),
  fixe({
    k: "carte",
    tag: "EXEMPLE",
    titre: "On passe sous 1",
    bulle: "À chaque cran, on **divise par 10**.",
    corps: [
      { k: "texte", texte: "10^{−1} = 1/10 = **0,1**" },
      { k: "texte", texte: "10^{−2} = 1/100 = **0,01**" },
      { k: "texte", texte: "10^{−3} = 1/1 000 = **0,001**" },
    ],
  }),
  fixe({
    k: "trous",
    titre: "À toi de passer sous 1",
    phrase: ["10^{−1} = ", " et 10^{−2} = ", ""],
    mots: ["0,01", "−10", "0,1"],
    attendus: ["0,1", "0,01"],
    pieges: { "−10": "Le signe moins de l'exposant veut dire 1 divisé par : 1 ÷ 10 = 0,1.", "0,1": "10^{−1}, c'est un dixième. 10^{−2}, c'est un centième.", "0,01": "10^{−1}, c'est un dixième. 10^{−2}, c'est un centième." },
    explication: "1 ÷ 10 = 0,1 et 1 ÷ 100 = 0,01.",
    indice: "10^{−1} = 1/10 et 10^{−2} = 1/100.",
  }),
  fixe({
    k: "carte",
    tag: "NOTION",
    titre: "La règle des rangs",
    bulle: "Regarde où se place le **1**.",
    corps: [
      { k: "texte", texte: "10^n s'écrit ==1 suivi de n zéros==." },
      { k: "texte", texte: "Dans 10^{−n}, ==le 1 est au n-ième rang== après la virgule." },
      { k: "texte", texte: "10^{−3} = 0,00**1** : le 1 est au 3^{e} rang." },
    ],
  }),
  fixe({
    k: "qcm",
    enonce: "10^{−4} = ?",
    grille: true,
    options: [
      { texte: "0,001", pourquoi: "Ici le 1 est au 3^{e} rang. Il doit être au 4^{e}." },
      { texte: "0,0001" },
      { texte: "0,00001", pourquoi: "Ici le 1 est au 5^{e} rang. Il doit être au 4^{e}." },
      { texte: "−10 000", pourquoi: "Un exposant négatif ne rend pas le résultat négatif." },
    ],
    bonne: 1,
    explication: "Le 1 est au 4^{e} rang après la virgule : 0,0001.",
  }),
  fixe({
    k: "dialogue",
    interactif: true,
    titre: "Aide Gribouille",
    repliques: [
      { qui: "prof", texte: "À toi, Gribouille : combien vaut 10^{−5} ?" },
      { qui: "gribouille", texte: "10^5 = 100 000, donc 10^{−5} = −100 000 !" },
      {
        qui: "question",
        texte: "Aide Gribouille : combien vaut 10^{−5} ?",
        options: ["−100 000", "0,0001", "0,00001"],
        bonne: 2,
        ok: "Oui ! C'est 1 divisé par 100 000.",
        ko: "C'est 1 divisé par 100 000.",
        kos: ["1 ÷ 100 000 est un nombre positif. Le signe moins n'est que dans l'exposant.", "0,0001, c'est 10^{−4} : le 1 est au 4^{e} rang.", ""],
      },
      { qui: "gribouille", texte: "Cinq crans de loupe : c'est tout petit, mais pas négatif. J'ai compris !", humeur: "contente" },
    ],
  }),
  fixe({
    k: "carte",
    tag: "MÉTHODE",
    titre: "Dans l'autre sens",
    bulle: "Pour retrouver l'exposant, **compte les chiffres** après la virgule.",
    corps: [
      { k: "texte", texte: "0,000001 a 6 chiffres après la virgule : 0,000001 = **10^{−6}**" },
      { k: "texte", texte: "10 000 000 a 7 zéros : 10 000 000 = **10^7**" },
    ],
  }),
  fixe({
    k: "qcm",
    tag: "L'intrus",
    enonce: "Trouve l'intrus",
    grille: true,
    options: [{ texte: "10^{−2}", pourquoi: VAUT }, { texte: "1/100", pourquoi: VAUT }, { texte: "0,01", pourquoi: VAUT }, { texte: "−100" }],
    bonne: 3,
    explication: "−100 est négatif, alors que les trois autres valent 0,01.",
  }),
  fixe({
    k: "monologue",
    bulles: ["Avec un exposant positif, on écrit 1 puis **autant de zéros** que l'exposant.", "Avec un exposant négatif, le 1 passe **après la virgule**.", "L'exposant donne le **rang du 1** après la virgule."],
    suite: {
      question: "Comment écrire 10^{−4} en nombre décimal sans se tromper ?",
      criteres: [
        { ok: "Tu parles du rang après la virgule, ou de diviser", manque: "Parle du rang du 1 après la virgule", re: "rang|virgule|divis|1 ?[/÷:]" },
        { ok: "Tu utilises le nombre 4", manque: "Utilise le nombre 4, donné par l'exposant", re: "4|quatr" },
        { ok: "Tu donnes 0,0001", manque: "Donne le résultat : 0,0001", re: "0[.,]0001(?!\\d)" },
      ],
      suggestion: "L'exposant est −4, donc le 1 est au 4^{e} rang après la virgule : 0,0001.",
      erreur: "[−-] ?10 ?000|[−-] ?40(?!\\d)|resultat (est )?negati",
    },
  }),
  fixe({ k: "bilan", points: ["10^n s'écrit 1 suivi de n zéros.", "Dans 10^{−n}, le 1 est au n-ième rang après la virgule.", "10^0 = 1.", "10^{−3} vaut **0,001**, et non −1 000."] }),
];

export const N4: Notion = {
  id: "N4",
  titre: "Les puissances de 10 en écriture décimale",
  ami: "rainette",
  reverberes: [
    cours("La loupe de Rainette", "Des très grands nombres aux très petits : les puissances de 10 se lisent en comptant les rangs.", "Rainette a une loupe magique. On regarde de plus près ?", etapes),
    exercices(
      "Le bon nombre de zéros",
      "Passer des puissances de 10 aux nombres décimaux, et retour.",
      "Je compte les zéros, et je ne me perds plus !",
      [g("N4-G1", "nombre"), g("N4-G2", "qcm"), g("N4-G4", "nombre"), g("N4-G5", "vraiFaux"), g("N4-G3", "qcm"), g("N4-G8", "dialogue"), g("N4-G9", "ordre"), g("N4-P1", "qcm")],
      ["10^n : 1 suivi de n zéros.", "10^{−n} : le 1 est au n-ième rang après la virgule.", "10^{−n} est petit, mais positif."],
    ),
    rappel(
      "Quelques défis sur les puissances, avec des exposants positifs, nuls et négatifs.",
      [g("G7", "nombre"), g("N2-G2", "qcm"), g("N3-G1", "qcm"), g("N2-G3", "nombre"), g("N3-G3", "nombre"), g("N3-G10", "ordre")],
      ["Pour n entier au moins égal à 2, a^n est le produit de n facteurs égaux à a.", "a^0 est égal à 1, pour tout nombre a non nul.", "a^{−n} est égal à 1/a^n."],
    ),
    dm([
      g("G8", "nombre"),
      g(["P1", "P2"], "probleme"),
      g("N2-G6", "trous"),
      g("N2-G3", "nombre"),
      g("N3-G3", "nombre"),
      g("N3-G9", "qcm"),
      g("N4-G1", "nombre"),
      g("N4-G3", "qcm"),
      g("N4-P1", "qcm"),
      g("N4-G2", "ouverte"),
    ]),
    controle([
      g("N4-G1", "nombre"),
      g("N4-G2", "qcm"),
      g("N4-G4", "nombre"),
      g("N4-G3", "qcm"),
      g("N4-G5", "vraiFaux"),
      g("N4-G7", "trous"),
      g("N4-G6", "qcm"),
      g("N4-G2", "qcm"),
      g("N4-G9", "ordre"),
      g("N4-P1", "qcm"),
    ]),
  ],
};
