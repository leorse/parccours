import type { Lecon } from "../types";

// MATH · 6ème · Droites, cercles et angles · « Droites parallèles et perpendiculaires ».

const droites: Lecon = {
  id: "math/6ème/3/0/0",
  type: "cours",
  titre: "Droites parallèles et perpendiculaires",
  resume: "Les reconnaître, les nommer, puis les tracer toi-même.",
  accroche: "Sors ta règle et ton équerre : Fil a besoin de nous !",
  ami: "fil",
  tuile: "tracés",
  puces: ["10 étapes", "2 tracés", "≈ 8 min"],
  etapes: [
    {
      k: "dialogue",
      interactif: false,
      titre: "Le pont de Fil",
      invitation: "Fil a un grand projet… Touche « Lire l'histoire ».",
      repliques: [
        { qui: "ami", texte: "Lumi ! Je veux tendre un pont de fils entre ces deux branches." },
        { qui: "ami", texte: "Mes deux grands fils doivent rester à la même distance, d'un bout à l'autre. Sinon, le pont penche !" },
        { qui: "lumi", texte: "Tu veux deux fils qui ne se rencontrent jamais : des fils **parallèles**." },
        { qui: "ami", texte: "Et les petits fils qui relient les deux grands ? Je les mets comment ?" },
        { qui: "lumi", texte: "Bien droits, en formant un **angle droit** avec les grands fils : on dit qu'ils sont **perpendiculaires**." },
        { qui: "ami", texte: "Mais comment être sûre que c'est bien droit ?" },
        { qui: "lumi", texte: "Avec une règle et une **équerre** ! L'équerre a un angle droit.", humeur: "content" },
        { qui: "lumi", texte: "On apprend à reconnaître ces droites, puis à les tracer." },
      ],
    },
    {
      k: "carte",
      tag: "NOTION",
      titre: "Deux droites, trois cas",
      lumi: "Deux droites peuvent se croiser… ou ne **jamais** se rencontrer !",
      corps: [{ k: "trois-cas" }],
    },
    {
      k: "qcm",
      enonce: "Les droites (d) et (d') sont…",
      figure: "perp",
      options: [
        { texte: "Parallèles", pourquoi: "Elles se coupent : elles ne peuvent pas être parallèles." },
        { texte: "Perpendiculaires" },
        { texte: "Ni l'un ni l'autre", pourquoi: "Regarde le petit carré : il code un angle droit." },
      ],
      bonne: 1,
      explication: "Le petit carré code un angle droit : (d) ⊥ (d').",
    },
    {
      k: "trace",
      mode: "par",
      A: { x: 64, y: 112 },
      B: { x: 246, y: 194 },
      C: { x: 150, y: 228 },
      depart: [
        { x: 70, y: 60 },
        { x: 230, y: 60 },
      ],
      explication: "Ta droite garde le même écart avec (AB) : elles sont parallèles, et elle passe bien par C.",
    },
    {
      k: "dialogue",
      interactif: true,
      titre: "Aide Fil",
      invitation: "Fil a tendu de nouveaux fils. Elle va avoir besoin de toi !",
      repliques: [
        { qui: "ami", texte: "Regarde mes deux nouveaux fils : ils ne se touchent pas ici, donc ils sont parallèles !" },
        { qui: "lumi", texte: "Attention : une droite est **infinie**. Regarde-les de plus près…" },
        { qui: "ami", texte: "Euh… ils se rapprochent un peu, vers la droite." },
        {
          qui: "question",
          texte: "Aide Fil : deux fils qui se rapprochent sont-ils parallèles ?",
          options: ["Oui", "Non"],
          bonne: 1,
          ok: "Exact : en les prolongeant, ils finiraient par se couper. Ils sont sécants.",
          ko: "Prolonge-les dans ta tête : s'ils se rapprochent, ils finiront par se couper.",
        },
        { qui: "ami", texte: "D'accord ! Et pour vérifier qu'un petit fil est perpendiculaire ?", humeur: "content" },
        {
          qui: "question",
          texte: "Quel outil faut-il pour vérifier un angle droit ?",
          options: ["Le compas", "L'équerre", "Le rapporteur"],
          bonne: 1,
          ok: "Oui : on pose l'angle droit de l'équerre contre les deux fils.",
          ko: "Cet outil sert à autre chose. Il faut un outil qui a un angle droit.",
        },
        { qui: "ami", texte: "Merci ! Mon pont va être parfait." },
        { qui: "lumi", texte: "À toi de tracer une perpendiculaire, maintenant !" },
      ],
    },
    {
      k: "trace",
      mode: "perp",
      A: { x: 48, y: 236 },
      B: { x: 254, y: 162 },
      C: { x: 134, y: 104 },
      depart: [
        { x: 70, y: 48 },
        { x: 270, y: 72 },
      ],
      explication: "Ta droite coupe (AB) en formant un angle droit, et elle passe par C.",
    },
    {
      k: "monologue",
      bulles: [
        "Petite pause ! On fait le point.",
        "Deux droites **perpendiculaires** se coupent en formant un **angle droit**. On le code avec un petit carré.",
        "Deux droites **parallèles** ne se coupent jamais, même très loin. On vérifie avec la règle et l'équerre.",
      ],
    },
    {
      k: "ouverte",
      question: "Comment reconnaître deux droites perpendiculaires ?",
      criteres: [
        { ok: "Tu dis qu'elles se coupent", manque: "Dis qu'elles se coupent", re: "coup|crois|secant|rencontr|touch" },
        { ok: "Tu parles de l'angle droit", manque: "Parle de l'angle droit", re: "angle droit|90|droit" },
        { ok: "Tu dis comment le vérifier (avec l'équerre)", manque: "Dis comment le vérifier (avec l'équerre)", re: "equerre" },
      ],
      suggestion: "Deux droites sont perpendiculaires si elles se coupent en formant un angle droit. On le vérifie avec l'équerre.",
    },
    {
      k: "saisie",
      contexte: "(d) et (d') se coupent en formant un angle droit.",
      phrase: ["Elles sont", "."],
      attendu: "perpendiculaires",
      confusions: {
        parallèles: "Non : des droites parallèles ne se coupent jamais. Ici, elles se coupent en formant un angle droit.",
        sécantes: "Elles sont bien sécantes, mais il y a un mot plus précis quand l'angle est droit.",
      },
      explication: "(d) ⊥ (d') : elles sont perpendiculaires.",
    },
    {
      k: "bilan",
      points: [
        "**Sécantes** : elles se coupent en un point.",
        "**Perpendiculaires** : elles se coupent en formant un angle droit. (d) ⊥ (d')",
        "**Parallèles** : elles ne se coupent jamais. (d) // (d')",
        "Une droite est **infinie** : on vérifie avec la règle et l'équerre.",
      ],
    },
  ],
};

export const LECONS_DROITES = [droites];
