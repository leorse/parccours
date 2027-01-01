import type { ReactNode } from "react";
import { mulberry32, round } from "../space/sky";
import type { landPalette } from "../space/color";
import { getPark, hash } from "./data";
import { wrap } from "../space/text";
import { Birch, Bush, ConeTree, PARK_OUTLINE, RoundTree, Tuft, type LampState } from "../space/decor";

// Géométrie et décor du parc, partagés par l'écran du parc et son gros plan sur un réverbère.

export const OUTLINE = PARK_OUTLINE;

/** Chaque réverbère scintille à son rythme : durée et décalage dépendent de son numéro. */
export const candle = (i: number): React.CSSProperties => ({ animationDuration: `${(2.3 + ((i * 0.37) % 1.4)).toFixed(2)}s`, animationDelay: `${(-((i * 0.83) % 3)).toFixed(2)}s` });

export type Land = ReturnType<typeof landPalette>;

// Repère du contenu défilant : largeur 400 ; distances mesurées depuis le bas.
const SPACING = 125; // entre deux leçons d'une même partie
// Entre une leçon et le milieu de la rivière. Plus grand en dessous : le réverbère
// (≈ 82 de haut) monte vers la rivière et ne doit pas toucher le pont (62 de demi-longueur).
const RIVER_GAP_BELOW = 150;
const RIVER_GAP_ABOVE = 85;
const PANNEAU_GAP = 55; // place du panneau entre la rivière et la première leçon d'une notion
const PANNEAU_BAS = 58; // du réverbère au milieu de son panneau, situé juste avant lui
const BOTTOM_PAD = 120;
const TOP_PAD = 150;
const EXAM_GAP = 150; // entre la dernière leçon et le grand réverbère du chapitre
export const EXAM_SCALE = 1.45;
const MIN_HEIGHT = 800;

export const AMPLITUDE = 60; // sinuosité du sentier
const WAVELENGTH = 150;
const LAMP_OFFSET = 46; // distance réverbère ↔ milieu du sentier


/* ------------------------------------------------------------------ */
/* Décor                                                               */
/* ------------------------------------------------------------------ */

// Un élément de décor tiré au hasard, dans les teintes du continent.
export function decorItem(key: string, x: number, y: number, rand: () => number, land: Land): ReactNode {
  const kind = rand();
  const s = 0.75 + rand() * 0.5;
  const at = { x: round(x), y: round(y) };
  if (kind < 0.3) return <RoundTree key={key} {...at} s={s} crown={land.foliage} light={land.foliageLight} />;
  if (kind < 0.42) return <Birch key={key} {...at} s={s} crown={land.foliageLight} />;
  if (kind < 0.58) return <ConeTree key={key} {...at} s={s} fill={rand() > 0.5 ? land.foliage : land.foliageDark} />;
  if (kind < 0.64) return <RoundTree key={key} {...at} s={s} crown={land.foliageDark} light={land.foliage} />;
  if (kind < 0.86) return <Bush key={key} {...at} s={s * 0.9} fill={land.foliage} light={land.foliageLight} />;
  return <Tuft key={key} {...at} />;
}

export type Sprite = { x: number; y: number; node: ReactNode };

/* ------------------------------------------------------------------ */
/* Rivière et pont                                                     */
/* ------------------------------------------------------------------ */

// Bord ondulé de la rivière, de gauche à droite sur toute la largeur visible.
function riverEdge(y: number, phase: number, x0: number, x1: number) {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 20) {
    pts.push(`${x} ${round(y + 6 * Math.sin(x / 40 + phase))}`);
  }
  return pts;
}

export function River({ y, x0, x1 }: { y: number; x0: number; x1: number }) {
  const topPts = riverEdge(y - 34, 0, x0, x1);
  const bottomPts = riverEdge(y + 34, 1.3, x0, x1);
  const top = `M${topPts.join(" L")}`;
  const bottom = `M${bottomPts.join(" L")}`;
  // Contour fermé : bord haut de gauche à droite, puis bord bas de droite à gauche.
  const outline = `M${[...topPts, ...[...bottomPts].reverse()].join(" L")} Z`;
  // Vaguelettes réparties sur toute la largeur.
  const ripples: string[] = [];
  for (let x = x0 + 30, k = 0; x < x1; x += 110, k++) {
    const dy = [-8, 12, -14, 6][k % 4];
    ripples.push(`M${x} ${y + dy} q12 -5 24 0`);
  }
  return (
    <g>
      <path d={outline} fill="#8ccbe8" />
      <path d={top} fill="none" stroke="#7a5a3a" strokeWidth="3" />
      <path d={bottom} fill="none" stroke="#7a5a3a" strokeWidth="3" />
      <g stroke="#e3f5fc" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9">
        {ripples.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </g>
  );
}

export function Bridge({ x, y, angle }: { x: number; y: number; angle: number }) {
  const planks = Array.from({ length: 13 }, (_, i) => -54 + i * 9);
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={OUTLINE} strokeLinejoin="round">
      <rect x="-30" y="-60" width="60" height="120" fill="#b07a48" strokeWidth="2.5" />
      {planks.map((py) => (
        <line key={py} x1="-30" y1={py} x2="30" y2={py} stroke="#7a4f2c" strokeWidth="1.8" />
      ))}
      <rect x="-37" y="-62" width="8" height="124" rx="2" fill="#8f5f36" strokeWidth="2" />
      <rect x="29" y="-62" width="8" height="124" rx="2" fill="#8f5f36" strokeWidth="2" />
      {[-56, -20, 20, 56].map((py) => (
        <g key={py}>
          <rect x="-39" y={py - 4} width="12" height="8" rx="2" fill="#7a4f2c" strokeWidth="1.8" />
          <rect x="27" y={py - 4} width="12" height="8" rx="2" fill="#7a4f2c" strokeWidth="1.8" />
        </g>
      ))}
    </g>
  );
}


/** Panneau de bois en travers du sentier : le titre de la notion qui commence. */
function Panneau({ y, titre }: { y: number; titre: string }) {
  const lignes = wrap(titre.replace("^n", "ⁿ"), 30);
  const w = Math.max(...lignes.map((l) => l.length)) * 8.4 + 34;
  const h = lignes.length * 18 + 14;
  return (
    <g stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round">
      {[-1, 1].map((c) => (
        <rect key={c} x={200 + c * (w / 2 - 22) - 4} y={y} width="8" height={h / 2 + 15} rx="2" fill="#8f5f36" />
      ))}
      <rect x={200 - w / 2} y={y - h / 2} width={w} height={h} rx="9" fill="#f3dcb0" />
      <text textAnchor="middle" fontSize="15" fontWeight="600" fill={OUTLINE} stroke="none" style={{ fontFamily: "var(--font-fredoka), sans-serif" }}>
        {lignes.map((l, i) => (
          <tspan key={i} x="200" y={y + 5 + (i - (lignes.length - 1) / 2) * 18}>
            {`${l} `}
          </tspan>
        ))}
      </text>
    </g>
  );
}

/** Sentier, réverbères, rivières et décor du cadre central (ne dépend pas de l'écran). */
export function buildScene(parkKey: string, land: Land, seen: number, hasExam: boolean) {
  const done = Math.min(seen, getPark(parkKey, seen).parts.reduce((a, b) => a + b, 0));
  const { parts, titres } = getPark(parkKey, seen);
  // Graine tirée de la clé entière : deux cours différents n'ont jamais le même décor.
  const rand = mulberry32(hash(parkKey) ^ 0x5bd1e995);
  const phase = rand() * Math.PI * 2;

  // Distances depuis le bas : leçons et rivières.
  const lessonD: number[] = [];
  const riverD: number[] = [];
  const panneauD: number[] = [];
  let d = BOTTOM_PAD;
  parts.forEach((count, p) => {
    if (titres) panneauD.push(d - PANNEAU_BAS);
    for (let k = 0; k < count; k++) {
      lessonD.push(d);
      if (k < count - 1) d += SPACING;
    }
    if (p < parts.length - 1) {
      riverD.push(d + RIVER_GAP_BELOW);
      d += RIVER_GAP_BELOW + RIVER_GAP_ABOVE + (titres ? PANNEAU_GAP : 0);
    }
  });
  const examD = hasExam ? d + EXAM_GAP : null;
  // Le grand réverbère (≈ 120 de haut) doit rester sous les icônes de l’en-tête.
  const height = Math.max(MIN_HEIGHT, d + TOP_PAD + (hasExam ? EXAM_GAP + 70 : 0));
  const toY = (dist: number) => height - dist;

  // Milieu du sentier, en fonction de la distance depuis le bas.
  const pathX = (dist: number) => 200 + AMPLITUDE * Math.sin(dist / WAVELENGTH + phase);
  const slope = (dist: number) => (AMPLITUDE / WAVELENGTH) * Math.cos(dist / WAVELENGTH + phase);

  let path = "";
  for (let dist = -40; dist <= height + 40; dist += 6) {
    path += `${dist === -40 ? "M" : "L"}${round(pathX(dist))} ${round(toY(dist))} `;
  }

  const lamps = lessonD.map((dist, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const cx = pathX(dist);
    const state: LampState = i < done ? "on" : i === done ? "next" : "off";
    return {
      i,
      state,
      x: round(cx + side * LAMP_OFFSET),
      y: round(toY(dist)),
      // Flaque de lumière sur le sentier, côté réverbère.
      haloX: round(cx + side * 16),
      // Milieu du sentier : les étoiles y sont centrées.
      pathCx: round(cx),
      double: rand() > 0.6,
    };
  });

  const rivers = riverD.map((dist) => ({
    y: round(toY(dist)),
    bridgeX: round(pathX(dist)),
    angle: round((Math.atan(slope(dist)) * 180) / Math.PI),
  }));
  const riverYs = rivers.map((r) => r.y);
  const grand = examD === null ? null : { x: round(pathX(examD)), y: round(toY(examD)) };

  // Arbres et buissons, à l'écart du sentier, des réverbères et des rivières.
  const panneaux = panneauD.map((dist) => round(toY(dist)));
  const decor: Sprite[] = [];
  const tries = Math.round(height / 9);
  for (let t = 0; t < tries; t++) {
    const x = -10 + rand() * 420;
    const dist = rand() * height;
    const y = toY(dist);
    if (Math.abs(x - pathX(dist)) < 82) continue;
    if (riverYs.some((ry) => Math.abs(y - ry) < 70)) continue;
    if (lamps.some((l) => Math.abs(l.x - x) < 34 && Math.abs(l.y - y) < 40)) continue;
    if (grand && Math.abs(grand.x - x) < 70 && y < grand.y + 30 && y > grand.y - 140) continue;
    // Un arbre planté juste devant un panneau en cacherait le titre.
    if (panneaux.some((py) => y > py - 30 && y < py + 120 && x > 20 && x < 380)) continue;
    if (decor.some((o) => Math.abs(o.y - y) < 26 && Math.abs(o.x - x) < 44)) continue;
    decor.push({ x, y, node: decorItem(`c${t}`, x, y, rand, land) });
  }

  // À part du décor : la vignette d'une leçon ne les montre pas (ils y seraient coupés).
  const signs: Sprite[] = panneaux.map((y, i) => ({ x: 200, y, node: <Panneau key={`p${i}`} y={y} titre={titres![i]} /> }));

  return { height, path, lamps, rivers, riverYs, decor, panneaux: signs, seen: done, grand };
}
