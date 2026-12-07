"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import styles from "./ParkScreen.module.css";
import { mulberry32 } from "../space/sky";
import { landPalette } from "../space/color";
import { BAND, sideBands, useViewportSpan } from "../space/viewport";
import { opposite, travelVars, type TravelDir } from "../space/travel";
import { buildScene, candle, decorItem, River, Bridge, OUTLINE, EXAM_SCALE, type Sprite } from "./scene";
import { cropOf, zoomTransform } from "./zoom";
import { LIGHTS } from "../exam/rewards";
import { LUMIERES_10 } from "../evaluation/lueurs";
import { HaloEtoiles } from "../space/stars";
import { Lamp } from "../space/decor";

const TRAVEL_OUT_MS = 600; // aligné sur l'animation travelOut du CSS
const ZOOM_MS = 520;

/* ------------------------------------------------------------------ */
/* Écran                                                               */
/* ------------------------------------------------------------------ */

type Props = {
  parkKey: string;
  /** Couleur du continent : prairie et feuillages en dérivent. */
  ground: string;
  /** Direction du traveling d'arrivée (celle du panneau choisi). */
  arriveDir: TravelDir;
  /** Retour aux panneaux, avec la direction du traveling de départ. */
  onBack: (dir: TravelDir) => void;
  onHome: () => void;
  /** Leçons déjà terminées (progression de l'élève). */
  seen: number;
  /** Ouverture d'une leçon : la prochaine, ou une leçon déjà allumée (révision). */
  onSelectLesson?: (index: number) => void;
  /** Meilleur niveau d'un DM ou d'un contrôle, par réverbère : 0 éteint, 1 à 3 étoiles, 4 platine. */
  niveaux?: Record<number, number>;
  /** Réverbère dont on revient : le parc s'ouvre en gros plan dessus puis dézoome. */
  retour?: number;
  /** Grand réverbère du chapitre (examens), en haut du sentier, s'il y a des examens. */
  exam?: { glass: string | null; etoiles?: 0 | 1 | 2 | 3; platine?: boolean; onOpen: () => void };
};

export function ParkScreen({ parkKey, ground, arriveDir, onBack, onHome, seen, onSelectLesson, exam, niveaux, retour }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<SVGSVGElement>(null);
  const span = useViewportSpan("column");
  const land = useMemo(() => landPalette(ground), [ground]);
  const [leaving, setLeaving] = useState<TravelDir | null>(null);
  const timers = useRef<number[]>([]);
  const [zooming, setZooming] = useState(false);
  const dezoomed = useRef(false);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // Retour : la caméra repart dans l'autre sens que celui de l'arrivée.
  function back() {
    if (leaving) return;
    const dir = opposite(arriveDir);
    setLeaving(dir);
    timers.current.push(window.setTimeout(() => onBack(dir), TRAVEL_OUT_MS));
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Backspace") back();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Sentier, réverbères, rivières et décor du cadre central (ne dépend pas de l'écran).
  const hasExam = !!exam;
  const scene = useMemo(() => buildScene(parkKey, land, seen, hasExam), [parkKey, land, seen, hasExam]);

  // Décor des côtés (écrans larges) : une bande de 100 de large à la fois, déterministe.
  const sideDecor = useMemo(() => {
    const out: Sprite[] = [];
    for (const x0 of sideBands(span)) {
      const rand = mulberry32(Math.round(x0) * 131 + scene.height);
      const band: Sprite[] = [];
      const tries = Math.round(scene.height / 36);
      for (let t = 0; t < tries; t++) {
        const x = x0 + 10 + rand() * (BAND - 20);
        const y = rand() * scene.height;
        if (scene.riverYs.some((ry) => Math.abs(y - ry) < 70)) continue;
        if (band.some((o) => Math.abs(o.y - y) < 26 && Math.abs(o.x - x) < 44)) continue;
        band.push({ x, y, node: decorItem(`s${x0}-${t}`, x, y, rand, land) });
      }
      out.push(...band);
    }
    return out;
  }, [span, scene, land]);

  // La caméra s'approche du réverbère choisi jusqu'au cadrage de la miniature.
  function open(i: number) {
    const scroller = scrollerRef.current;
    const content = contentRef.current;
    if (zooming || leaving) return;
    if (!scroller || !content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onSelectLesson?.(i);
    setZooming(true);
    scroller.style.transformOrigin = "0 0";
    scroller.animate([{ transform: "none" }, { transform: zoomTransform(scroller, content, cropOf(scene.lamps[i])) }], { duration: ZOOM_MS, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "forwards" }).onfinish = () => onSelectLesson?.(i);
  }

  // Ouverture : le parc est centré sur la prochaine leçon (ou la dernière).
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const content = contentRef.current;
    if (!scroller || !content) return;
    const target = scene.lamps[retour ?? Math.min(scene.seen, scene.lamps.length - 1)];
    const unit = content.clientWidth / 400;
    scroller.scrollTop = target.y * unit - scroller.clientHeight * 0.55;
    // Retour d'une leçon : on repart du gros plan et on dézoome.
    if (retour === undefined || dezoomed.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    dezoomed.current = true;
    scroller.style.transformOrigin = "0 0";
    scroller.animate([{ transform: zoomTransform(scroller, content, cropOf(target)) }, { transform: "none" }], { duration: ZOOM_MS, easing: "cubic-bezier(0.45, 0, 0.25, 1)" });
  }, [scene, retour]);

  // Réverbères et décor triés de haut en bas : ce qui est plus bas passe devant.
  const sprites: Sprite[] = [
    ...scene.decor,
    ...sideDecor,
    ...scene.lamps.map((l) => ({
      x: l.x,
      y: l.y,
      node:
        l.state !== "off" ? (
          <g
            key={`lamp-${l.i}`}
            role="button"
            tabIndex={0}
            aria-label={l.state === "next" ? `Leçon ${l.i + 1} : commencer` : `Leçon ${l.i + 1} : revoir`}
            className={styles.next}
            onClick={() => open(l.i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open(l.i);
              }
            }}
          >
            <rect x={l.x - 30} y={l.y - 95} width="60" height="105" fill="transparent" />
            {/* Le halo au sol (ou les étoiles) ouvre aussi la leçon */}
            <ellipse cx={l.haloX} cy={l.y} rx="56" ry="34" fill="transparent" />
            {!!niveaux?.[l.i] && <ellipse cx={l.pathCx} cy={l.y} rx="68" ry="30" fill="transparent" />}
            <Lamp x={l.x} y={l.y} double={l.double} state={l.state} glass={niveaux?.[l.i] === undefined ? undefined : LIGHTS[LUMIERES_10[niveaux[l.i]]].glass} glowFill={niveaux?.[l.i] === 0 ? "none" : "url(#park-glow)"} flickerClassName={styles.flicker} candleClassName={styles.candle} candleStyle={candle(l.i)} />
          </g>
        ) : (
          <Lamp key={`lamp-${l.i}`} x={l.x} y={l.y} double={l.double} state={l.state} glowFill="url(#park-glow)" flickerClassName={styles.flicker} candleClassName={styles.candle} candleStyle={candle(l.i)} />
        ),
    })),
    ...(scene.grand && exam
      ? [
          {
            x: scene.grand.x,
            y: scene.grand.y,
            node: (
              <g
                key="grand"
                role="button"
                tabIndex={0}
                aria-label="Grand réverbère du chapitre : examens"
                className={styles.next}
                onClick={exam.onOpen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    exam.onOpen();
                  }
                }}
              >
                <rect x={scene.grand.x - 40} y={scene.grand.y - 130} width="80" height="140" fill="transparent" />
                <ellipse cx={scene.grand.x} cy={scene.grand.y - 4} rx="80" ry="38" fill="transparent" />
                {exam.glass && !exam.etoiles && !exam.platine && <ellipse cx={scene.grand.x} cy={scene.grand.y - 4} rx="70" ry="30" fill="url(#park-exam-halo)" />}
                {exam.etoiles ? (
                  <g className={styles.candle} style={candle(99)}>
                    <HaloEtoiles n={exam.etoiles} x={scene.grand.x} y={scene.grand.y - 4} s={1.7} />
                  </g>
                ) : null}
                {exam.platine && (
                  <g className={styles.candle} style={candle(99)}>
                    <HaloEtoiles n="platine" x={scene.grand.x} y={scene.grand.y - 4} s={1.7} />
                  </g>
                )}
                <g transform={`translate(${scene.grand.x} ${scene.grand.y}) scale(${EXAM_SCALE}) translate(${-scene.grand.x} ${-scene.grand.y})`}>
                  <Lamp
                    x={scene.grand.x}
                    y={scene.grand.y}
                    double
                    state={exam.glass ? "on" : scene.seen >= scene.lamps.length ? "next" : "off"}
                    glass={exam.glass ?? undefined}
                    glowFill="url(#park-exam-glow)"
                    flickerClassName={styles.flicker}
                    candleClassName={styles.candle}
                    candleStyle={candle(99)}
                  />
                </g>
              </g>
            ),
          },
        ]
      : []),
  ].sort((a, b) => a.y - b.y);

  const travel = leaving ?? arriveDir;

  return (
    <div
      className={`${styles.root} ${leaving ? styles.leaving : retour === undefined ? styles.arriving : ""} ${zooming ? styles.zooming : ""}`}
      style={{ background: land.ground, ...travelVars(travel) }}
    >
      <div className={styles.scroller} ref={scrollerRef}>
        <svg
          ref={contentRef}
          className={styles.content}
          viewBox={`0 0 400 ${scene.height}`}
          style={{ aspectRatio: `400 / ${scene.height}` }}
        >
          <defs>
            <radialGradient id="park-halo">
              <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
              <stop offset="0.55" stopColor="#fff7c2" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="park-exam-glow">
              <stop offset="0" stopColor={exam?.glass ?? "#fff3b0"} stopOpacity="0.95" />
              <stop offset="1" stopColor={exam?.glass ?? "#fff3b0"} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="park-exam-halo">
              <stop offset="0" stopColor={exam?.glass ?? "#fff3b0"} stopOpacity="0.8" />
              <stop offset="1" stopColor={exam?.glass ?? "#fff3b0"} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="park-glow">
              <stop offset="0" stopColor="#fff3b0" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sentier */}
          <path d={scene.path} fill="none" stroke={OUTLINE} strokeWidth="52" strokeLinecap="round" strokeLinejoin="round" />
          <path d={scene.path} fill="none" stroke={land.path} strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />

          {/* Flaques de lumière des réverbères allumés, sur le sentier */}
          {scene.lamps
            .filter((l) => l.state !== "off" && niveaux?.[l.i] !== 0)
            .map((l) => {
              const n = niveaux?.[l.i] ?? 0;
              // 1 à 3 étoiles : le halo prend leur forme ; le niveau maximal est une grosse étoile platine.
              if (n >= 1 && n <= 3)
                return (
                  <g key={l.i} className={styles.candle} style={candle(l.i)}>
                    <HaloEtoiles n={n as 1 | 2 | 3} x={l.pathCx} y={l.y} />
                  </g>
                );
              if (n === 4)
                return (
                  <g key={l.i} className={styles.candle} style={candle(l.i)}>
                    <HaloEtoiles n="platine" x={l.pathCx} y={l.y} />
                  </g>
                );
              return (
                <g key={l.i}>
                  <ellipse
                key={l.i}
                    cx={l.haloX}
                    cy={l.y}
                    rx="56"
                    ry="34"
                    fill="url(#park-halo)"
                    className={l.state === "next" ? styles.flicker : styles.candle}
                    style={l.state === "on" ? candle(l.i) : undefined}
                  />
                </g>
              );
            })}

          {scene.rivers.map((r, i) => (
            <g key={i}>
              <River y={r.y} x0={span.xMin - 100} x1={span.xMax + 100} />
              <Bridge x={r.bridgeX} y={r.y} angle={r.angle} />
            </g>
          ))}

          {sprites.map((sp) => sp.node)}
        </svg>
      </div>

      {/* En-tête fixe : retour et accueil (pas de texte) */}
      <div className={styles.header}>
        <svg viewBox="0 0 400 100" className={styles.headerSvg}>
          <g
            role="button"
            tabIndex={0}
            aria-label="Retour aux cours"
            className={styles.icon}
            onClick={back}
            onKeyDown={(e) => e.key === "Enter" && back()}
          >
            <rect x="4" y="10" width="56" height="70" fill="transparent" />
            {/* Pastille claire : l'icône reste lisible au-dessus des arbres */}
            <circle cx="31" cy="46" r="24" fill="#ffffff" fillOpacity="0.7" />
            <path d="M40 28 L22 46 L40 64" fill="none" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g
            role="button"
            tabIndex={0}
            aria-label="Accueil"
            className={styles.icon}
            onClick={onHome}
            onKeyDown={(e) => e.key === "Enter" && onHome()}
          >
            <rect x="336" y="10" width="60" height="70" fill="transparent" />
            <circle cx="364" cy="46" r="24" fill="#ffffff" fillOpacity="0.7" />
            <path
              d="M346 46 L364 30 L382 46 M350 43 L350 62 L378 62 L378 43 M359 62 L359 51 L369 51 L369 62"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
