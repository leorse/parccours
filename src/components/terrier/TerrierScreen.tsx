"use client";

import { useEffect, useRef } from "react";
import { bestReward, ETOILES } from "../exam/rewards";
import { SUBJECTS } from "../subjects/data";
import { getProgress, setTerrierVu, type Progress } from "@/lib/progress";
import { mountTerrier, type RoomState, type TerrierHandle } from "./engine";
import "./terrier.css";

/** État du terrier déduit de la progression : rien à stocker en plus. */
export function terrierState(progress: Progress): Record<string, RoomState> {
  const out: Record<string, RoomState> = {};
  for (const { id } of SUBJECTS) {
    const p = `${id}/`;
    const room: RoomState = { open: false, stars: 0, platine: false };
    for (const [k, n] of Object.entries(progress.seen)) if (k.startsWith(p) && n > 0) room.open = true;
    // DM et contrôles des parcs : 1 à 3 étoiles, 4 = platine (compte 3 étoiles).
    for (const [k, r] of Object.entries(progress.records)) {
      if (!k.startsWith(p) || r.meilleur <= 0) continue;
      room.stars += Math.min(3, r.meilleur);
      if (r.meilleur >= 4) room.platine = true;
    }
    // Examens de chapitre : meilleure récompense obtenue.
    for (const [k, levels] of Object.entries(progress.exams)) {
      if (!k.startsWith(p)) continue;
      const best = bestReward(levels);
      room.stars += best === "platine" ? 3 : ETOILES[best];
      if (best === "platine") room.platine = true;
    }
    if (room.stars > 0) room.open = true;
    out[id] = room;
  }
  return out;
}

// Ce que l'élève a déjà vu (progress.terrierVu) : au retour, seuls les nouveaux
// déblocages (pièce creusée, trésors, platine) sont animés.
export function TerrierScreen({ progress }: { progress: Progress }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const handle = useRef<TerrierHandle | null>(null);
  const ready = useRef(false);
  const target = terrierState(progress);
  const targetKey = JSON.stringify(target);

  useEffect(() => {
    const h = mountTerrier(rootRef.current!);
    handle.current = h;
    // D'abord l'état déjà vu, sans animation ; les nouveautés sont jouées ensuite.
    h.apply(getProgress().terrierVu, false);
    const t = window.setTimeout(() => {
      ready.current = true;
      const now = JSON.parse(rootRef.current?.dataset.target ?? "{}");
      h.apply(now, true);
      setTerrierVu(now);
    }, 900);
    return () => {
      window.clearTimeout(t);
      ready.current = false;
      handle.current = null;
      h.destroy();
    };
  }, []);

  // Progression mise à jour pendant la visite (synchronisation avec le serveur, debug).
  useEffect(() => {
    if (!ready.current || !handle.current) return;
    const now = JSON.parse(targetKey);
    handle.current.apply(now, true);
    setTerrierVu(now);
  }, [targetKey]);

  return <div ref={rootRef} className="terrier" data-target={targetKey} aria-label="Terrier de Gribouille" />;
}
