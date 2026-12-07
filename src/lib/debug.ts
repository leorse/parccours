"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

// Mode debug : réservé au développeur, invisible tant qu'il n'est pas activé.
// Activation : `debug()` dans la console du navigateur, ou `?debug` dans l'adresse.
// Désactivation : `debug(false)`, `?debug=0`, ou la croix de la pastille flottante.
// Les écrans n'ont aucun rendu propre au debug : ils exposent seulement leur contexte
// (question courante, action « valider ») que l'overlay flottant affiche à sa façon.

const KEY = "parccours.debug";

/** Action « valider ce réverbère avec le score que je veux ». */
export type DebugValider = {
  /** Ce que mesure le score : « lueurs », « /10 », « bonnes réponses ». */
  unite: string;
  min: number;
  max: number;
  defaut: number;
  fn: (score: number) => void;
};

export type DebugContexte = {
  /** Où l'on est (« Leçon · étape 3/9 »). */
  titre?: string;
  /** Réponse(s) attendue(s) de la question affichée. */
  reponse?: string[];
  valider?: DebugValider;
  /** Passer à l'étape / la question suivante sans répondre. */
  passer?: () => void;
};

let actif = false;
let loaded = false;
let contexte: DebugContexte | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    actif = window.localStorage.getItem(KEY) === "1";
  } catch {
    actif = false;
  }
}

export function setDebug(on: boolean) {
  load();
  actif = on;
  if (!on) contexte = null;
  try {
    if (on) window.localStorage.setItem(KEY, "1");
    else window.localStorage.removeItem(KEY);
  } catch {
    /* stockage indisponible : le mode vaut pour cette page seulement */
  }
  emit();
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

const getActif = () => (load(), actif);

export function useDebug(): boolean {
  return useSyncExternalStore(subscribe, getActif, () => false);
}

export function useDebugContexte(): DebugContexte | null {
  return useSyncExternalStore(subscribe, () => contexte, () => null);
}

/**
 * Un écran déclare son contexte de debug. `lire` n'est appelé que si le mode est actif,
 * à chaque rendu de l'écran ; il ne coûte rien (et ne rend rien) sinon.
 */
export function useDebugEcran(lire: () => DebugContexte) {
  const on = useDebug();
  const ref = useRef(lire);
  useEffect(() => {
    ref.current = lire;
  });
  useEffect(() => {
    if (!on) return;
    const c = ref.current();
    // Les actions passent par la ref : toujours la version la plus récente de l'écran.
    contexte = {
      ...c,
      valider: c.valider && { ...c.valider, fn: (n) => ref.current().valider?.fn(n) },
      passer: c.passer && (() => ref.current().passer?.()),
    };
    emit();
  });
  useEffect(
    () => () => {
      contexte = null;
      emit();
    },
    [],
  );
}

declare global {
  interface Window {
    debug?: (on?: boolean) => string;
  }
}

/** Installe la commande console et lit `?debug` ; appelé une fois par l'overlay. */
export function installerCommandeDebug() {
  window.debug = (on = true) => {
    setDebug(on);
    return on ? "Mode debug activé." : "Mode debug désactivé.";
  };
  const p = new URLSearchParams(window.location.search).get("debug");
  if (p !== null) setDebug(!["0", "false", "off"].includes(p));
}

// Parc / chapitre affichés à l'écran (renseignés par AppFlow) : le panneau « Scores » en dépend.
export type DebugParc = { parkKey: string; chapterKey: string } | null;
let parc: DebugParc = null;

export function useDebugParc(p: DebugParc) {
  const on = useDebug();
  const parkKey = p?.parkKey;
  const chapterKey = p?.chapterKey;
  useEffect(() => {
    if (!on) return;
    parc = parkKey && chapterKey ? { parkKey, chapterKey } : null;
    emit();
    return () => {
      parc = null;
      emit();
    };
  }, [on, parkKey, chapterKey]);
}

export function useDebugParcCourant(): DebugParc {
  return useSyncExternalStore(subscribe, () => parc, () => null);
}
