// Modèle de données des leçons (cf. docs/PARCCOURS-LECONS-SPEC.md § 11).

export type Ton = "normal" | "sobre";
export type Humeur = "contente" | "pensive" | "oups" | "ravie" | "calme";
export type Ami = "noisette" | "pio" | "fil" | "bruno";
export type Pt = { x: number; y: number };

/**
 * Texte enrichi minimal : **gras** et ==surligné== (mot-clé en jaune).
 * Rendu par <Rich> ; pas de HTML libre dans le contenu.
 */
export type Rich = string;

export type Option = { texte: string; pourquoi?: string };

export type Replique =
  /** humeur : celle de l’ami à partir de cette réplique (il est soulagé une fois que Lumi a répondu). */
  | { qui: "lumi" | "ami"; texte: Rich; humeur?: "inquiet" | "content" }
  | { qui: "question"; texte: string; options: string[]; bonne: number; ok: string; ko: string };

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
  criteres: Critere[];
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
  | { k: "archive"; texte: string };

export type Etape = (
  | {
      k: "carte";
      tag: "NOTION" | "EXEMPLE" | "MÉTHODE" | "FRISE" | "MÉMOIRE";
      titre: string;
      lumi?: Rich;
      /** Bulle de Lumi placée sous l'illustration (au lieu d'au-dessus). */
      lumiApres?: boolean;
      corps: Illustration[];
    }
  | {
      k: "dialogue";
      interactif: boolean;
      titre: string;
      /** Invitation affichée quand le dialogue est encore vide. */
      invitation: string;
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
  | { k: "trous"; tag?: string; titre: string; lumi?: Rich; contexte?: string; phrase: string[]; mots: string[]; attendus: string[]; explication: string; indice?: string }
  | { k: "ordre"; tag?: string; titre: string; items: { id: string; texte: string; date: string }[]; ordre: string[]; explication: string; indice?: string }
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
  type: "cours" | "exercices" | "histoire";
  titre: string;
  resume: string;
  /** Bulle d'accroche de Lumi sur l'écran d'ouverture. */
  accroche: string;
  ami?: Ami;
  /** Puces de l'écran d'ouverture (« 7 étapes », « 3 défis »…). */
  puces: string[];
  /** Ce que compte la tuile du milieu du bilan. */
  tuile?: "défis" | "tracés" | "calculs";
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
export type Recompense = "eteint" | "lueur" | "bronze" | "argent" | "or" | "platine";
