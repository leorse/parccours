"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Ami } from "./types";

// Ce que l'écran de leçon fournit à chaque étape.
export type StepApi = {
  index: number;
  ground: string;
  ami?: Ami;
  sobre: boolean;
  /** Numéro du défi (« DÉFI 2 »), s'il y a lieu. */
  defi?: number;
  /** Étape suivante. */
  next: () => void;
  /** Résultat d'un défi : lueurs gagnées, réussi du premier coup ? */
  result: (r: { lueurs: number; firstTry: boolean }) => void;
  /** L'étape peut consommer « ← » (ex. retirer la dernière réplique) : renvoie true si c'est fait. */
  setBackHandler: (fn: (() => boolean) | null) => void;
  /** Remplace le compteur de l'en-tête (dialogue : réplique n / N, sans lanterne). */
  setHeader: (h: { n: number; total: number; lantern: boolean } | null) => void;
  /** Mémoire de l'étape, conservée quand on revient en arrière. */
  store: Map<string, unknown>;
  /** Fin de la leçon (bilan). */
  finish: () => void;
  /** Lueurs et défis cumulés (bilan). */
  totals: () => { lueurs: number; reussis: number; defis: number };
};

export const StepContext = createContext<StepApi | null>(null);

export function useStep(): StepApi {
  const ctx = useContext(StepContext);
  if (!ctx) throw new Error("useStep hors d'une étape");
  return ctx;
}

/** useState dont la valeur survit au démontage de l'étape (retour arrière puis avant). */
export function useStepState<T>(name: string, init: T | (() => T)) {
  const { store, index } = useStep();
  const key = `${index}:${name}`;
  const [value, setValue] = useState<T>(() => {
    if (store.has(key)) return store.get(key) as T;
    const v = typeof init === "function" ? (init as () => T)() : init;
    store.set(key, v);
    return v;
  });
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        store.set(key, v);
        return v;
      });
    },
    [store, key],
  );
  return [value, set] as const;
}

/** Enregistre la gestion de « ← » pour la durée de vie de l'étape. */
export function useBackHandler(fn: () => boolean) {
  const { setBackHandler } = useStep();
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    setBackHandler(() => ref.current());
    return () => setBackHandler(null);
  }, [setBackHandler]);
}
