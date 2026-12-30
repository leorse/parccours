"use client";

import { createContext, useContext, type ReactNode } from "react";
import { GribouilleAvatar } from "../mascot/Gribouille";
import { AMIS, AmiAvatar } from "./characters";
import styles from "./lesson.module.css";
import type { Ami, Humeur } from "./types";

// Le « prof » d'une leçon : l'ami qui connaît le sujet (Rainette pour les puissances…).
// C'est lui qui s'adresse à l'élève : explications, indices, corrections. Gribouille pose les questions.

/** Prof de la leçon ou de l'examen en cours ; null : pas encore de prof, Gribouille parle à sa place. */
export const ProfContext = createContext<Ami | null>(null);

export function useProf(): { ami: Ami | null; nom: string } {
  const ami = useContext(ProfContext);
  return { ami, nom: ami ? AMIS[ami].nom : "Gribouille" };
}

/** Portrait du prof (bulles, bandeaux, boutons…). */
export function Prof({ humeur = "contente", size = 44, className }: { humeur?: Humeur; size?: number; className?: string }) {
  const { ami } = useProf();
  return ami ? <AmiAvatar ami={ami} humeur={humeur} size={size} className={className} /> : <GribouilleAvatar humeur={humeur} size={size} className={className} />;
}

/** Bulle du prof, avec son portrait. */
export function ProfDit({ children, humeur = "contente", size = 56 }: { children: ReactNode; humeur?: Humeur; size?: number }) {
  return (
    <div className={styles.bubbleRow}>
      <Prof humeur={humeur} size={size} className={humeur === "calme" ? undefined : styles.bob} />
      <div className={styles.bubble}>{children}</div>
    </div>
  );
}
