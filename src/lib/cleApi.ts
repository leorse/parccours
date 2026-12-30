"use client";

import { useSyncExternalStore } from "react";
import { CLE_HEADER, cleBienFormee } from "./cleApiFormat";

// Clé API 1min.ai, saisie dans les Réglages. Elle ne vit que dans ce navigateur : ni dans le
// code, ni dans les secrets Cloudflare, ni dans D1. Elle accompagne chaque appel à l'IA.

export type CleApi = {
  cle: string;
  /** Date (ms) du dernier contrôle par 1min.ai. */
  controle: number;
  /** Le dernier contrôle a échoué : clé supprimée, désactivée ou expirée. */
  refusee: boolean;
};

export type ResultatTest = "valide" | "refusee" | "format" | "session" | "indisponible";

const KEY = "parccours.cleApi";

let state: CleApi | null = null;
let loaded = false;
const listeners = new Set<() => void>();

function lire(): CleApi | null {
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    try {
      const p = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Partial<CleApi> | null;
      if (typeof p?.cle === "string" && cleBienFormee(p.cle)) {
        state = { cle: p.cle, controle: Number(p.controle) || 0, refusee: p.refusee === true };
      }
    } catch {
      /* stockage indisponible ou illisible : pas de clé */
    }
  }
  return state;
}

function ecrire(next: CleApi | null) {
  loaded = true;
  state = next;
  try {
    if (next) window.localStorage.setItem(KEY, JSON.stringify(next));
    else window.localStorage.removeItem(KEY);
  } catch {
    /* stockage indisponible : la clé vaut pour cette page seulement */
  }
  listeners.forEach((l) => l());
}

export const oublierCle = () => ecrire(null);

/** Note le verdict de 1min.ai, sauf si la clé a été changée ou retirée entre-temps. */
function noter(cle: string, refusee: boolean) {
  if (lire()?.cle === cle) ecrire({ cle, controle: Date.now(), refusee });
}

export function useCleApi(): CleApi | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    lire,
    () => null,
  );
}

async function envoyer(url: string, cle: string, body: unknown): Promise<Response> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", [CLE_HEADER]: cle },
    body: JSON.stringify(body),
  });
  // 403 : réservé par nos routes à « clé refusée par 1min.ai ».
  if (res.ok || res.status === 403) noter(cle, res.status === 403);
  return res;
}

/** Appel d'une route IA avec la clé de l'appareil ; lève une erreur s'il n'y en a pas. */
export async function appelerIA(url: string, body: unknown): Promise<Response> {
  const cle = lire()?.cle;
  if (!cle) throw new Error("Aucune clé API");
  return envoyer(url, cle, body);
}

export async function testerCle(cle: string): Promise<ResultatTest> {
  if (!cleBienFormee(cle)) return "format";
  try {
    const res = await envoyer("/api/cle", cle, {});
    if (res.ok) return "valide";
    if (res.status === 403) return "refusee";
    return res.status === 401 ? "session" : "indisponible";
  } catch {
    return "indisponible";
  }
}

/** Teste une nouvelle clé et ne la garde que si 1min.ai l'accepte. */
export async function enregistrerCle(cle: string): Promise<ResultatTest> {
  const resultat = await testerCle(cle);
  if (resultat === "valide") ecrire({ cle, controle: Date.now(), refusee: false });
  return resultat;
}
