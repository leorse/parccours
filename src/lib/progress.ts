"use client";

import { useSyncExternalStore } from "react";
import type { NiveauExamen } from "@/components/lesson/types";

// Progression de l'élève : gardée dans le navigateur, et synchronisée avec D1
// (/api/progress) quand l'élève est connecté. Remplace SEEN / DEFAULT_SEEN.

export type Progress = {
  v: 1;
  /** Clé du parc ("math/3ème/0/0") → nombre de leçons terminées (dans l'ordre). */
  seen: Record<string, number>;
  /** Total des lueurs gagnées. */
  lueurs: number;
  /** Clé du chapitre ("math/3ème/0") → meilleur résultat par niveau d'examen. */
  exams: Record<string, Partial<Record<NiveauExamen, number>>>;
  /** Notions manquées au petit défi, à revoir dans une prochaine leçon. */
  missed: string[];
};

const KEY = "parccours.progress";
const EMPTY: Progress = { v: 1, seen: {}, lueurs: 0, exams: {}, missed: [] };

let state: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function parse(raw: string | null | undefined): Progress | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Partial<Progress>;
    if (p?.v !== 1) return null;
    return { ...EMPTY, ...p, seen: p.seen ?? {}, exams: p.exams ?? {}, missed: p.missed ?? [] };
  } catch {
    return null;
  }
}

// Fusion de deux progressions (appareil ↔ serveur) : on garde toujours le meilleur.
function merge(a: Progress, b: Progress): Progress {
  const seen = { ...a.seen };
  for (const [k, n] of Object.entries(b.seen)) seen[k] = Math.max(seen[k] ?? 0, n);
  const exams: Progress["exams"] = { ...a.exams };
  for (const [k, levels] of Object.entries(b.exams)) {
    const cur = { ...(exams[k] ?? {}) };
    for (const [lvl, score] of Object.entries(levels) as [NiveauExamen, number][]) {
      cur[lvl] = Math.max(cur[lvl] ?? -1, score);
    }
    exams[k] = cur;
  }
  return { v: 1, seen, exams, lueurs: Math.max(a.lueurs, b.lueurs), missed: [...new Set([...a.missed, ...b.missed])] };
}

function emit() {
  listeners.forEach((l) => l());
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = parse(window.localStorage.getItem(KEY)) ?? EMPTY;
  } catch {
    state = EMPTY;
  }
  // Synchronisation avec le serveur (ignorée si l'élève n'est pas connecté).
  fetch("/api/progress")
    .then((r) => (r.ok ? (r.json() as Promise<{ value: string | null }>) : null))
    .then((data) => {
      const remote = parse(data?.value);
      if (!remote) return;
      state = merge(state, remote);
      persistLocal();
      emit();
    })
    .catch(() => {});
}

function persistLocal() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible (navigation privée…) : la progression reste en mémoire */
  }
}

function save(next: Progress) {
  state = next;
  persistLocal();
  emit();
  fetch("/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ value: JSON.stringify(state) }),
  }).catch(() => {});
}

function subscribe(listener: () => void) {
  ensureLoaded();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getProgress() {
  ensureLoaded();
  return state;
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getProgress, () => EMPTY);
}

/** Leçon `index` terminée dans le parc `parkKey`, avec les lueurs gagnées. */
export function completeLesson(parkKey: string, index: number, lueurs: number) {
  const cur = getProgress();
  save({
    ...cur,
    seen: { ...cur.seen, [parkKey]: Math.max(cur.seen[parkKey] ?? 0, index + 1) },
    lueurs: cur.lueurs + lueurs,
  });
}

/** Résultat d'un examen : on garde le meilleur score par niveau. */
export function recordExam(chapterKey: string, niveau: NiveauExamen, score: number, missed: string[], lueurs: number) {
  const cur = getProgress();
  const levels = { ...(cur.exams[chapterKey] ?? {}) };
  levels[niveau] = Math.max(levels[niveau] ?? -1, score);
  save({
    ...cur,
    exams: { ...cur.exams, [chapterKey]: levels },
    lueurs: cur.lueurs + lueurs,
    missed: niveau === "doux" ? [...new Set([...cur.missed, ...missed])] : cur.missed,
  });
}
