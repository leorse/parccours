"use client";

import { useSyncExternalStore } from "react";
import { gain, PALIERS, type Sur } from "@/components/evaluation/lueurs";
import type { NiveauExamen } from "@/components/lesson/types";
import { oublierCle } from "./cleApi";

// Progression de l'élève : gardée dans le navigateur, et synchronisée avec D1
// (/api/progress) pour le compte connecté (cf. setCompte). Remplace SEEN / DEFAULT_SEEN.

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
  /** Gabarit ("G7") → valeurs déjà vues, de la plus ancienne à la plus récente. */
  vus: Record<string, string[]>;
  /** Clé du réverbère ("math/3ème/1/0/4") → record d'un DM, d'un contrôle ou d'un examen. */
  records: Record<string, Record10>;
  /** Clé du réverbère → dernier essai de DM ou d'examen (en cours, ou rendu). */
  dm: Record<string, EssaiDM>;
  /** Dernier parc visité : le bouton « parc » de la barre y ramène. */
  dernierParc?: DernierParc;
  /** Ce que l'élève a déjà vu dans le terrier, par matière : seules les nouveautés sont animées. */
  terrierVu: Record<string, PieceVue>;
};

export type DernierParc = {
  subjectId: string;
  year: string;
  chapterIndex: number;
  courseIndex: number;
  dir: "left" | "right";
  /** Date de la visite : la plus récente l'emporte à la synchronisation. */
  maj: number;
};

export type PieceVue = { open: boolean; stars: number; platine: boolean };

/** meilleur : niveau de 0 (éteint) à 3 (étoiles), puis 4 (platine). */
export type Record10 = { meilleur: number; note: number; essais: number };

export type EssaiDM = {
  graine: number;
  /** Valeurs tirées : avec la graine, elles redonnent les mêmes questions. */
  cles: string[];
  reponses: (string[] | null)[];
  i: number;
  fini?: boolean;
  /** Date de dernière modification : la plus récente l'emporte à la synchronisation. */
  maj: number;
};

const KEY = "parccours.progress";
/** Compte à qui appartient la progression gardée dans ce navigateur. */
const OWNER_KEY = "parccours.progress.compte";
const EMPTY: Progress = { v: 1, seen: {}, lueurs: 0, exams: {}, missed: [], vus: {}, records: {}, dm: {}, terrierVu: {} };

let state: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function parse(raw: string | null | undefined): Progress | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Partial<Progress>;
    if (p?.v !== 1) return null;
    return { ...EMPTY, ...p, seen: p.seen ?? {}, exams: p.exams ?? {}, missed: p.missed ?? [], vus: p.vus ?? {}, records: p.records ?? {}, dm: p.dm ?? {}, terrierVu: p.terrierVu ?? {} };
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
  const vus = { ...a.vus };
  for (const [g, cles] of Object.entries(b.vus)) vus[g] = [...new Set([...cles, ...(vus[g] ?? [])])];
  const records = { ...a.records };
  for (const [k, r] of Object.entries(b.records)) {
    const cur = records[k];
    records[k] = cur ? { meilleur: Math.max(cur.meilleur, r.meilleur), note: Math.max(cur.note, r.note), essais: Math.max(cur.essais, r.essais) } : r;
  }
  const dm = { ...a.dm };
  for (const [k, e] of Object.entries(b.dm)) if (!dm[k] || e.maj > dm[k].maj) dm[k] = e;
  const dernierParc = !a.dernierParc || (b.dernierParc && b.dernierParc.maj > a.dernierParc.maj) ? b.dernierParc : a.dernierParc;
  const terrierVu = { ...a.terrierVu };
  for (const [k, v] of Object.entries(b.terrierVu)) {
    const cur = terrierVu[k];
    terrierVu[k] = cur ? { open: cur.open || v.open, stars: Math.max(cur.stars, v.stars), platine: cur.platine || v.platine } : v;
  }
  return { v: 1, seen, exams, vus, records, dm, dernierParc, terrierVu, lueurs: Math.max(a.lueurs, b.lueurs), missed: [...new Set([...a.missed, ...b.missed])] };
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
}

/** Compte connecté (identifiant Google, ou compte simulé en dev) ; null : pas de synchronisation. */
let compte: string | null = null;

/**
 * Appelé quand la session change. À la connexion, la progression du navigateur est
 * fusionnée avec celle de D1, sauf si elle appartient à un autre compte (elle est alors
 * oubliée). Sans session, rien n'est effacé : une session injoignable (hors ligne)
 * ne doit pas faire perdre la progression ; seule `deconnexion` l'efface.
 */
export function setCompte(id: string | null) {
  ensureLoaded();
  if (id === compte) return;
  compte = id;
  if (!id) return;
  try {
    const owner = window.localStorage.getItem(OWNER_KEY);
    if (owner && owner !== id) {
      state = EMPTY;
      persistLocal();
      oublierCle();
      emit();
    }
    window.localStorage.setItem(OWNER_KEY, id);
  } catch {
    /* stockage indisponible */
  }
  fetch("/api/progress")
    .then((r) => (r.ok ? (r.json() as Promise<{ value: string | null }>) : null))
    .then((data) => {
      if (compte !== id || !data) return;
      const remote = parse(data.value);
      // Renvoie le résultat de la fusion : ce qui n'était que sur cet appareil rejoint le compte.
      save(remote ? merge(state, remote) : state);
    })
    .catch(() => {});
}

/** Déconnexion volontaire : la progression et la clé API de ce navigateur sont oubliées (appareil partagé). */
export function deconnexion() {
  ensureLoaded();
  compte = null;
  clearTimeout(envoi);
  state = EMPTY;
  oublierCle();
  try {
    window.localStorage.removeItem(KEY);
    window.localStorage.removeItem(OWNER_KEY);
  } catch {
    /* stockage indisponible */
  }
  emit();
}

function persistLocal() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible (navigation privée…) : la progression reste en mémoire */
  }
}

let envoi: ReturnType<typeof setTimeout> | undefined;

function save(next: Progress) {
  state = next;
  persistLocal();
  emit();
  // Envoi groupé : une réponse de DM se tape lettre par lettre.
  clearTimeout(envoi);
  if (!compte) return;
  envoi = setTimeout(() => {
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value: JSON.stringify(state) }),
      keepalive: true,
    }).catch(() => {});
  }, 600);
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

/** Parc ouvert : le bouton « parc » de la barre y ramènera. */
export function setDernierParc(parc: Omit<DernierParc, "maj">) {
  const cur = getProgress();
  const d = cur.dernierParc;
  if (d && d.subjectId === parc.subjectId && d.year === parc.year && d.chapterIndex === parc.chapterIndex && d.courseIndex === parc.courseIndex && d.dir === parc.dir) return;
  save({ ...cur, dernierParc: { ...parc, maj: Date.now() } });
}

/** Déblocages du terrier montrés à l'élève. */
export function setTerrierVu(vu: Record<string, PieceVue>) {
  const cur = getProgress();
  if (JSON.stringify(cur.terrierVu) === JSON.stringify(vu)) return;
  save({ ...cur, terrierVu: vu });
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

/** Mémorise les valeurs tirées ("G7:9^3") : les prochains essais les évitent. */
export function marquerVus(cles: string[]) {
  const cur = getProgress();
  const vus = { ...cur.vus };
  for (const c of cles.filter(Boolean)) {
    const i = c.indexOf(":");
    const g = c.slice(0, i);
    const v = c.slice(i + 1);
    vus[g] = [...(vus[g] ?? []).filter((x) => x !== v), v];
  }
  save({ ...cur, vus });
}

export function sauverDM(key: string, essai: Omit<EssaiDM, "maj">) {
  const cur = getProgress();
  save({ ...cur, dm: { ...cur.dm, [key]: { ...essai, maj: Date.now() } } });
}

/** DM rendu, contrôle ou examen terminé : le réverbère garde sa meilleure lumière. */
export function terminerEvaluation(parkKey: string, index: number, note: number, lumiere: number, sur: Sur) {
  const cur = getProgress();
  const key = `${parkKey}/${index}`;
  const record = cur.records[key];
  const avant = record?.meilleur ?? null;
  const gagne = gain(lumiere, avant, sur);
  const essai = cur.dm[key];
  save({
    ...cur,
    seen: { ...cur.seen, [parkKey]: Math.max(cur.seen[parkKey] ?? 0, index + 1) },
    lueurs: cur.lueurs + gagne,
    records: { ...cur.records, [key]: { meilleur: Math.max(avant ?? 0, lumiere), note: Math.max(record?.note ?? 0, note), essais: (record?.essais ?? 0) + 1 } },
    dm: essai ? { ...cur.dm, [key]: { ...essai, fini: true, maj: Date.now() } } : cur.dm,
  });
  return { gagne, avant };
}

// --- Outils du mode debug : écrasent la progression au lieu de garder le meilleur. ---

/**
 * Fixe l'état d'un réverbère. `lumiere` : 0 = éteint, 1 à 4 = bronze … platine (DM / contrôle) ;
 * pour une leçon ordinaire, 0 = éteint, 1 = allumé. Éteindre le réverbère i éteint aussi les suivants
 * (la progression d'un parc est une suite). Les lueurs déjà gagnées ne sont pas retirées.
 */
export function debugFixerReverbere(parkKey: string, index: number, lumiere: number, sur: Sur | null) {
  const cur = getProgress();
  const key = `${parkKey}/${index}`;
  const records = { ...cur.records };
  const dm = { ...cur.dm };
  let seen = cur.seen[parkKey] ?? 0;
  if (lumiere <= 0) {
    delete records[key];
    delete dm[key];
    seen = Math.min(seen, index);
  } else {
    seen = Math.max(seen, index + 1);
    if (sur) records[key] = { meilleur: lumiere, note: PALIERS[sur][lumiere - 1], essais: Math.max(records[key]?.essais ?? 0, 1) };
  }
  save({ ...cur, seen: { ...cur.seen, [parkKey]: seen }, records, dm });
}

/** Fixe le score d'un niveau d'examen de chapitre (null : l'efface). */
export function debugFixerExamen(chapterKey: string, niveau: NiveauExamen, score: number | null) {
  const cur = getProgress();
  const levels = { ...(cur.exams[chapterKey] ?? {}) };
  if (score === null) delete levels[niveau];
  else levels[niveau] = score;
  save({ ...cur, exams: { ...cur.exams, [chapterKey]: levels } });
}
