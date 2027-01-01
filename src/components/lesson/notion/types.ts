import type { Ami, Etape, Lecon } from "../types";

// Une notion = une suite de réverbères : cours écrit en dur, exercices et évaluations
// dont les valeurs sont tirées de « gabarits » à chaque essai.

export type GabaritId = "G1" | "G2" | "G3" | "G4" | "G5" | "G6" | "G7" | "G8" | "G9" | "G10" | "G11" | "G12" | "P1" | "P2" | "P3" | "P4" | `N2-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}` | "N2-P1" | `N3-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11}` | "N3-P1"
  | `N4-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | "N4-P1" | `N5-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}` | "N5-P1" | `N6-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | "N6-P1"
  | `N7-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | "N7-P1" | `N8-G${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}` | "N8-P1" | "EX-G1" | "EX-G2";

/** La forme que prend la question ; chaque gabarit déclare celles qu'il sait produire. */
export type Format = "qcm" | "trous" | "saisie" | "nombre" | "vraiFaux" | "dialogue" | "ordre" | "ouverte" | "monologue" | "probleme";

export type Source =
  | { source: "fixe"; etape: Etape }
  | {
      source: "genere";
      /** Plusieurs gabarits : l'un d'eux est tiré au sort. */
      gabarit: GabaritId | GabaritId[];
      format: Format;
      /** Impose l'exposant (« au carré » ou « au cube »). */
      n?: 2 | 3;
    };

/** Réverbères notés : DM et contrôle sur 10, examen de fin de bloc sur 20. */
export type TypeEvaluation = "dm" | "controle" | "examen";

export type Reverbere = {
  type: Lecon["type"] | TypeEvaluation;
  titre: string;
  resume: string;
  accroche: string;
  puces: string[];
  etapes: Source[];
};

export type Notion = {
  id: string;
  titre: string;
  ami: Ami;
  reverberes: Reverbere[];
};

export type Gabarit<T = unknown> = {
  /** Notion travaillée, pour la liste « À revoir ». */
  libelle: string;
  /** Toutes les valeurs possibles. */
  tirages: () => T[];
  /** Identifiant d'un tirage, ex. « 9^3 ». */
  cle: (t: T) => string;
  /** Puissances que la question utilise : deux questions d'un essai n'en partagent aucune. */
  couples: (t: T) => string[];
  /** Exposant du tirage, pour `Source.n`. */
  exposant?: (t: T) => number;
  formats: Partial<Record<Format, (t: T, alea: () => number) => Etape>>;
};
