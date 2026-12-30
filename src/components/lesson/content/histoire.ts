import type { Lecon } from "../types";

// HISTOIRE-GÉO · 3ème · La Seconde Guerre mondiale · « Une guerre mondiale (1939-1945) ».
// ⚠ Chiffres à vérifier par un enseignant sur une source (cf. spec § 14).
// Le document d'archive est un emplacement réservé : à choisir dans un fonds reconnu,
// avec sa source et sa date. Jamais de citation inventée ni d'image générée d'un fait réel.

const guerreMondiale: Lecon = {
  id: "histoire-geo/3ème/2/0/0",
  type: "cours",
  titre: "Une guerre mondiale (1939-1945)",
  resume: "Les grandes étapes du conflit, et un moment de mémoire.",
  accroche: "Aujourd'hui, Pio nous fait remonter le temps jusqu'en 1939.",
  ami: "pio",
  puces: ["7 étapes", "2 défis", "1 moment de mémoire"],
  etapes: [
    {
      k: "dialogue",
      interactif: false,
      titre: "Le monument aux morts",
      invitation: "Gribouille s'est arrêtée devant un monument, et Pio connaît son histoire… Touche « Lire l'histoire ».",
      repliques: [
        { qui: "gribouille", texte: "Pio, tu passes ici tous les jours avec ton courrier. C'est quoi, ce monument ?" },
        { qui: "prof", texte: "C'est le monument aux morts du village." },
        { qui: "gribouille", texte: "Il y a des noms gravés, et deux dates : 1939 – 1945. Qu'est-ce qui s'est passé ?" },
        { qui: "prof", texte: "C'est la **Seconde Guerre mondiale**. Elle a duré six ans, de 1939 à 1945." },
        { qui: "gribouille", texte: "Mondiale ? Ça veut dire que le monde entier s'est battu ?" },
        { qui: "prof", texte: "Presque : la guerre a touché l'Europe, l'Afrique, l'Asie et le Pacifique. Deux camps s'affrontent : l'**Axe** (l'Allemagne nazie, l'Italie, le Japon) et les **Alliés**." },
        { qui: "gribouille", texte: "Et les noms sur le monument ?" },
        { qui: "prof", texte: "Ce sont des habitants morts pendant la guerre. Dans le monde, il y a eu plus de 60 millions de morts, en majorité des civils.", humeur: "calme" },
        { qui: "prof", texte: "Remontons le temps ensemble, étape par étape." },
      ],
    },
    {
      k: "carte",
      tag: "FRISE",
      titre: "Six ans de guerre",
      bulle: "Deux temps : jusqu'en 1942, l'**Axe** avance. Ensuite, les **Alliés** reprennent le dessus.",
      corps: [
        {
          k: "frise",
          items: [
            { annee: "1939", quand: "1er septembre", texte: "L'Allemagne envahit la Pologne. La France et le Royaume-Uni lui déclarent la guerre.", camp: "axe" },
            { annee: "1940", quand: "Juin", texte: "Défaite de la France. Le 18 juin, le général de Gaulle appelle à continuer le combat.", camp: "axe" },
            { annee: "1941", quand: "Juin et décembre", texte: "L'Allemagne attaque l'URSS, le Japon attaque les États-Unis à Pearl Harbor.", camp: "axe" },
            { annee: "1943", quand: "Février", texte: "Victoire soviétique à Stalingrad : le tournant de la guerre.", camp: "allies" },
            { annee: "1944", quand: "6 juin", texte: "Débarquement allié en Normandie.", camp: "allies" },
            { annee: "1945", quand: "8 mai", texte: "Capitulation de l'Allemagne.", camp: "allies" },
            { annee: "1945", quand: "2 septembre", texte: "Capitulation du Japon, après les bombes atomiques d'Hiroshima et de Nagasaki.", camp: "allies" },
          ],
        },
      ],
    },
    {
      k: "ordre",
      titre: "Remets les événements dans l'ordre",
      items: [
        { id: "normandie", texte: "Débarquement en Normandie", date: "1944" },
        { id: "pologne", texte: "L'Allemagne envahit la Pologne", date: "1939" },
        { id: "capitulation", texte: "Capitulation de l'Allemagne", date: "1945" },
        { id: "pearl", texte: "Le Japon attaque Pearl Harbor", date: "1941" },
      ],
      ordre: ["pologne", "pearl", "normandie", "capitulation"],
      explication: "1939, 1941, 1944, 1945 : l'Axe avance d'abord, puis les Alliés l'emportent.",
      indice: "Relis la frise : la guerre commence en Pologne et se termine par une capitulation.",
    },
    {
      k: "qcm",
      enonce: "Quel est le mot juste ?",
      contexte: "France, 1940-1944",
      phrase: "Ceux qui refusent la défaite et combattent l'occupant forment ___.",
      options: [
        { texte: "la Collaboration", pourquoi: "La collaboration, c'est au contraire travailler avec l'occupant : c'est le choix du régime de Vichy." },
        { texte: "la Résistance" },
        { texte: "la Libération", pourquoi: "La Libération, c'est la fin de l'occupation, en 1944." },
        { texte: "la Mobilisation", pourquoi: "La mobilisation, c'est l'appel des soldats au début de la guerre." },
      ],
      bonne: 1,
      explication: "Les résistants refusent la défaite. Le 18 juin 1940, de Gaulle appelle à les rejoindre depuis Londres.",
    },
    {
      k: "carte",
      tag: "MÉMOIRE",
      ton: "sobre",
      titre: "La Shoah",
      corps: [
        {
          k: "texte",
          texte:
            "Pendant la guerre, les nazis organisent l'extermination des Juifs d'Europe : c'est la **Shoah**, un **génocide**. Près de **6 millions** de Juifs sont assassinés, dans les ghettos, par des fusillades et dans des centres de mise à mort comme Auschwitz-Birkenau.",
        },
        {
          k: "texte",
          texte:
            "**En France**, environ 76 000 Juifs sont déportés ; seuls 2 500 environ reviennent. Les nazis persécutent et assassinent aussi des Tsiganes, des personnes handicapées et des opposants.",
        },
        { k: "archive", texte: "[Photographie ou extrait de témoignage, issu d'un fonds reconnu, avec sa source et sa date]" },
      ],
    },
    {
      k: "qcm",
      ton: "sobre",
      enonce: "Qu'appelle-t-on la Shoah ?",
      options: [
        { texte: "L'extermination des Juifs d'Europe par les nazis" },
        { texte: "Le débarquement allié en Normandie", pourquoi: "Le débarquement allié a lieu le 6 juin 1944 : c'est un événement militaire." },
        { texte: "L'occupation de la France par l'Allemagne", pourquoi: "L'occupation désigne la présence de l'armée allemande en France, de 1940 à 1944." },
      ],
      bonne: 0,
      explication: "La Shoah désigne le génocide des Juifs d'Europe, organisé par les nazis. Près de 6 millions de personnes ont été assassinées.",
    },
    {
      k: "bilan",
      points: [
        "De **1939 à 1945**, la guerre touche l'Europe, l'Afrique, l'Asie et le Pacifique.",
        "Jusqu'en 1942, l'Axe avance ; après **Stalingrad**, les Alliés l'emportent.",
        "En France, certains choisissent la **Résistance**, le régime de Vichy la **collaboration**.",
        "Les nazis commettent un génocide : la **Shoah**, près de 6 millions de Juifs assassinés.",
      ],
    },
  ],
};

export const LECONS_GUERRE = [guerreMondiale];
