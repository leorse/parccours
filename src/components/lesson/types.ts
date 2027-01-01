// Modèle de données des leçons (cf. docs/PARCCOURS-LECONS-SPEC.md § 11).

export type Ton = "normal" | "sobre";
export type Humeur = "contente" | "pensive" | "oups" | "ravie" | "calme";
export type Ami = "noisette" | "pio" | "fil" | "bruno" | "rainette";
export type Pt = { x: number; y: number };

/**
 * Texte enrichi minimal : **gras**, ==surligné== (mot-clé en jaune) et exposants (5^3, 10^{12}).
 * Rendu par <Rich> ; pas de HTML libre dans le contenu.
 */
export type Rich = string;

export type Option = { texte: string; pourquoi?: string };

export type Replique =
  /** humeur : celle de Gribouille à partir de cette réplique (pensive au départ, contente une fois qu'elle a compris). */
  | { qui: "prof" | "gribouille"; texte: Rich; humeur?: Humeur }
  /** kos : explication propre à chaque mauvaise option (sinon `ko`). */
  | { qui: "question"; texte: string; options: string[]; bonne: number; ok: string; ko: string; kos?: string[] };

export type Critere = {
  /** Phrase affichée quand le critère est rempli. */
  ok: string;
  /** Phrase affichée quand il manque. */
  manque: string;
  /** Repli par mots-clés si l'IA est indisponible (expression régulière, insensible à la casse). */
  re: string;
};

export type QuestionOuverte = {
  question: string;
  /** Le premier est le raisonnement attendu : sans lui, la question n'est pas réussie dans un DM ou un contrôle. */
  criteres: Critere[];
  /** Repli par mots-clés : réponse qui contredit le cours (les négations, « et non 5 + 5 », sont ignorées). */
  erreur?: string;
  suggestion: string;
};

/** Illustrations des cartes de cours, dessinées par le code. */
export type Illustration =
  | { k: "lucioles"; total: number; parRangee: number; legende: Rich; calcul: Rich }
  | { k: "rangements"; ok: number[]; ko: number[]; n: number }
  | { k: "paires"; n: number }
  | { k: "trois-cas" }
  | { k: "carre-binome" }
  | { k: "identites" }
  | { k: "frise"; items: { annee: string; quand: string; texte: string; camp: "axe" | "allies" }[] }
  | { k: "texte"; texte: Rich }
  /** Les nénuphars se multiplient jour après jour. */
  | { k: "nenuphars"; facteur: number; jours: number }
  /** Une puissance annotée : base et exposant. */
  | { k: "anatomie"; base: number; exposant: number }
  | { k: "carre-cube"; cote: number }
  /** Chacun le répète à `branches` nouvelles personnes. */
  | { k: "arbre"; branches: number; tours: number }
  | { k: "coffres"; n: number }
  | { k: "cube"; arete: number }
  | { k: "archive"; texte: string };

export type Etape = (
  | {
      k: "carte";
      tag: "NOTION" | "EXEMPLE" | "MÉTHODE" | "FRISE" | "MÉMOIRE";
      titre: string;
      /** Bulle du prof. */
      bulle?: Rich;
      /** Bulle placée sous l'illustration (au lieu d'au-dessus). */
      bulleApres?: boolean;
      corps: Illustration[];
    }
  | {
      k: "dialogue";
      interactif: boolean;
      titre: string;
      repliques: Replique[];
    }
  | { k: "monologue"; bulles: Rich[]; suite?: QuestionOuverte }
  | {
      k: "qcm";
      tag?: string;
      enonce: Rich;
      /** Contexte en petit au-dessus de la phrase (« 12 ÷ 3 = 4 reste 0 »). */
      contexte?: string;
      /** Phrase à trou : « ___ » est remplacé en direct par l'option choisie. */
      phrase?: string;
      /** Figure de géométrie à reconnaître. */
      figure?: "perp" | "par" | "sec";
      options: Option[];
      bonne: number;
      grille?: boolean;
      explication: string;
    }
  | {
      k: "trous";
      tag?: string;
      titre: string;
      bulle?: Rich;
      contexte?: string;
      phrase: string[];
      mots: string[];
      attendus: string[];
      explication: string;
      indice?: string;
      /** Numéros des trous écrits en exposant. */
      exposants?: number[];
      /** Explication propre à un mot mal placé. */
      pieges?: Record<string, string>;
    }
  /** date : détail dévoilé à la vérification. invite : texte d'une case vide. */
  | { k: "ordre"; tag?: string; titre: string; items: { id: string; texte: string; date?: string }[]; ordre: string[]; explication: string; indice?: string; invite?: string }
  /** Écrire un nombre au clavier ; `exposant` : la case est en position d'exposant. */
  | { k: "nombre"; tag?: string; titre: string; contexte?: string; phrase: [Rich, Rich]; exposant?: boolean; attendu: number; pieges?: Record<string, string>; explication: string; indice?: string }
  /** Problème : écrire la puissance puis la calculer, avec une aide en trois paliers. */
  | { k: "probleme"; tag?: string; titre: string; enonce: Rich; unite: string; base: number; exposant: number; pieges: Record<string, string>; dessin: Illustration; explication: string }
  | {
      k: "saisie";
      contexte: string;
      phrase: [string, string];
      attendu: string;
      confusions?: Record<string, string>;
      explication: string;
    }
  | { k: "trace"; mode: "par" | "perp"; A: Pt; B: Pt; C: Pt; depart: [Pt, Pt]; explication: string }
  | { k: "calcul"; exo: string }
  | ({ k: "ouverte" } & QuestionOuverte)
  | { k: "bilan"; points: Rich[] }
) & { ton?: Ton };

export type Lecon = {
  id: string;
  type: "cours" | "exercices" | "histoire" | "problemes";
  titre: string;
  resume: string;
  /** Bulle d'accroche de Gribouille sur l'écran d'ouverture. */
  accroche: string;
  /** Le prof de la leçon : il explique, corrige et répond à Gribouille. */
  ami?: Ami;
  /** Puces de l'écran d'ouverture (« 7 étapes », « 3 défis »…). */
  puces: string[];
  /** Ce que compte la tuile du milieu du bilan. */
  tuile?: "défis" | "tracés" | "calculs";
  /** Compte aussi les dialogues interactifs et les questions ouvertes comme défis. */
  compteTout?: boolean;
  ton?: Ton;
  etapes: Etape[];
};

export type QuestionExamen = {
  enonce: string;
  options: string[];
  bonne: number;
  /** Notion travaillée, pour la liste « À revoir ». */
  notion: string;
};

export type NiveauExamen = "doux" | "sur10" | "sur20";
export type Recompense = "eteint" | "lueur" | "etoile1" | "etoile2" | "etoile3" | "platine";
