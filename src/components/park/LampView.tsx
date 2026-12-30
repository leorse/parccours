"use client";

import { createContext, useMemo } from "react";
import { useProgress } from "@/lib/progress";
import { LUMIERES_10 } from "../evaluation/lueurs";
import { LIGHTS } from "../exam/rewards";
import styles from "../lesson/lesson.module.css";
import type { Humeur } from "../lesson/types";
import { GribouilleArt } from "../mascot/Gribouille";
import { landPalette } from "../space/color";
import { Lamp } from "../space/decor";
import { HaloEtoiles } from "../space/stars";
import { Bridge, buildScene, candle, OUTLINE, River } from "./scene";
import { CROP_W, cropOf } from "./zoom";

/** Réverbère du parc d'où la leçon a été ouverte. */
export const ParkLamp = createContext<{ parkKey: string; index: number; hasExam: boolean } | null>(null);

type Props = { parkKey: string; index: number; hasExam: boolean; ground: string; lit: boolean; humeur: Humeur; tall: boolean };

/** Gros plan sur un réverbère : le même décor, le même réverbère et le même halo que dans le parc. */
export function LampView({ parkKey, index, hasExam, ground, lit, humeur, tall }: Props) {
  const progress = useProgress();
  const seen = progress.seen[parkKey] ?? 0;
  const land = useMemo(() => landPalette(ground), [ground]);
  const scene = useMemo(() => buildScene(parkKey, land, seen, hasExam), [parkKey, land, seen, hasExam]);
  const lamp = scene.lamps[index];
  if (!lamp) return null;

  const state = lit || lamp.state === "on" ? "on" : "next";
  const center = cropOf(lamp);
  const h = (CROP_W * (tall ? 300 : 210)) / 360;
  const top = center.y - h / 2;
  // Gribouille se tient de l'autre côté du sentier, tournée vers le réverbère.
  const side = lamp.x > lamp.pathCx ? -1 : 1;

  // Réverbères et décor triés de haut en bas, comme dans le parc.
  const sprites = [
    ...scene.decor,
    ...scene.lamps.map((l) => {
      const mine = l.i === index;
      const n = progress.records[`${parkKey}/${l.i}`]?.meilleur;
      return {
        y: l.y,
        node: (
          <Lamp
            key={`lamp-${l.i}`}
            x={l.x}
            y={l.y}
            double={l.double}
            state={mine ? state : l.state}
            glass={n === undefined ? undefined : LIGHTS[LUMIERES_10[n]].glass}
            glowFill={n === 0 ? "none" : "url(#view-glow)"}
            flickerClassName={styles.flicker}
            candleClassName={styles.candle}
            candleStyle={candle(l.i)}
          />
        ),
      };
    }),
  ].sort((a, b) => a.y - b.y);

  return (
    <svg viewBox={`${center.x - CROP_W / 2} ${top} ${CROP_W} ${h}`} className={styles.sceneSvg} role="img" aria-label="Le réverbère de la leçon">
      <defs>
        <radialGradient id="view-halo">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset="0.55" stopColor="#fff7c2" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="view-glow">
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={center.x - CROP_W / 2} y={top} width={CROP_W} height={h} fill={ground} />
      <path d={scene.path} fill="none" stroke={OUTLINE} strokeWidth="52" strokeLinecap="round" strokeLinejoin="round" />
      <path d={scene.path} fill="none" stroke={land.path} strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
      {scene.lamps.map((l) => {
        const n = progress.records[`${parkKey}/${l.i}`]?.meilleur;
        const on = l.i === index ? state : l.state;
        if (on === "off" || n === 0) return null;
        return (
          <g key={l.i} className={on === "next" ? styles.flicker : styles.candle}>
            {n ? <HaloEtoiles n={n === 4 ? "platine" : (n as 1 | 2 | 3)} x={l.pathCx} y={l.y} /> : <ellipse cx={l.haloX} cy={l.y} rx="56" ry="34" fill="url(#view-halo)" />}
          </g>
        );
      })}
      {scene.rivers.map((r, i) => (
        <g key={i}>
          <River y={r.y} x0={-100} x1={500} />
          <Bridge x={r.bridgeX} y={r.y} angle={r.angle} />
        </g>
      ))}
      {sprites.map((s) => s.node)}
      <g transform={`translate(${center.x + side * 58} ${lamp.y + 14}) scale(0.7)`}>
        <g className={styles.respire}>
          <GribouilleArt humeur={humeur} miroir={side > 0} trait={1.6} />
        </g>
      </g>
    </svg>
  );
}
