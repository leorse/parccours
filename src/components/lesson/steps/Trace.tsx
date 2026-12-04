"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "../lesson.module.css";
import { Lumi } from "../characters";
import { useStep, useStepState } from "../stepContext";
import type { Etape, Pt } from "../types";
import { AnswerBanner, Button, Footer, Tag } from "../ui";
import { useChallenge } from "./challenge";

type TraceEtape = Extract<Etape, { k: "trace" }>;

// Tracé d'une droite à la main (adapté de droite_parallele.html) :
// deux lucioles à faire glisser ; même logique de calcul que le script.
const W = 300;
const H = 300;
const DIAG = Math.hypot(W, H);
/** Tolérances : plus larges que le script (1°, 0,8 %) pour rester faisables au doigt. */
const TOL_ANGLE = 3;
const TOL_DIST = 0.025 * DIAG;
const O = "#14102a";
const LINE = "#4b3a6b";

const angleOf = (p: Pt, q: Pt) => (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;

/** Écart d'angle entre deux droites, modulo 180°, dans [0, 90]. */
function angleBetween(a1: number, a2: number) {
  let d = Math.abs(a1 - a2) % 180;
  if (d > 90) d = 180 - d;
  return d;
}

function distToLine(c: Pt, p: Pt, q: Pt) {
  const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
  return Math.abs((q.x - p.x) * (p.y - c.y) - (p.x - c.x) * (q.y - p.y)) / len;
}

/** Droite (pq) prolongée jusqu'aux bords de la figure. */
function extend(p: Pt, q: Pt): [Pt, Pt] {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  if (Math.hypot(dx, dy) < 1e-6) return [p, q];
  const ts: number[] = [];
  if (Math.abs(dx) > 1e-9) ts.push(-p.x / dx, (W - p.x) / dx);
  if (Math.abs(dy) > 1e-9) ts.push(-p.y / dy, (H - p.y) / dy);
  const pts = ts
    .map((t) => ({ x: p.x + t * dx, y: p.y + t * dy, t }))
    .filter((r) => r.x >= -0.5 && r.x <= W + 0.5 && r.y >= -0.5 && r.y <= H + 0.5)
    .sort((a, b) => a.t - b.t);
  return pts.length >= 2 ? [pts[0], pts[pts.length - 1]] : [p, q];
}

function intersect(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt | null {
  const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(d) < 1e-9) return null;
  const a = p1.x * p2.y - p1.y * p2.x;
  const b = p3.x * p4.y - p3.y * p4.x;
  return { x: (a * (p3.x - p4.x) - (p1.x - p2.x) * b) / d, y: (a * (p3.y - p4.y) - (p1.y - p2.y) * b) / d };
}

/** Deux petits traits « // » au milieu d'un segment, pour coder le parallélisme. */
function ParMarks({ p, q }: { p: Pt; q: Pt }) {
  const m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
  const a = Math.atan2(q.y - p.y, q.x - p.x);
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const nx = -uy;
  const ny = ux;
  return (
    <g stroke={O} strokeWidth="2" strokeLinecap="round">
      {[-4, 4].map((o) => {
        const cx = m.x + ux * o;
        const cy = m.y + uy * o;
        return <line key={o} x1={cx - nx * 6 - ux * 3} y1={cy - ny * 6 - uy * 3} x2={cx + nx * 6 + ux * 3} y2={cy + ny * 6 + uy * 3} />;
      })}
    </g>
  );
}

export function Trace({ e }: { e: TraceEtape }) {
  const { next } = useStep();
  const [h, setH] = useStepState<[Pt, Pt]>("handles", e.depart);
  const { verdict, solved, verify, retry, lueurs } = useChallenge();
  const svgRef = useRef<SVGSVGElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const locked = solved || verdict === "ko";

  const aAB = angleOf(e.A, e.B);
  const aD = angleOf(h[0], h[1]);
  const diff = angleBetween(aAB, aD);
  const angleOk = e.mode === "par" ? diff <= TOL_ANGLE : Math.abs(diff - 90) <= TOL_ANGLE;
  const throughC = distToLine(e.C, h[0], h[1]) <= TOL_DIST;
  const [l1, l2] = extend(h[0], h[1]);
  const [ab1, ab2] = extend(e.A, e.B);
  const D = e.mode === "perp" ? intersect(e.A, e.B, h[0], h[1]) : null;
  const Din = D && D.x >= 0 && D.x <= W && D.y >= 0 && D.y <= H;
  const nom = e.mode === "par" ? "parallèle" : "perpendiculaire";

  function toSvg(ev: PointerEvent): Pt {
    const svg = svgRef.current!;
    const r = svg.getBoundingClientRect();
    return {
      x: Math.max(6, Math.min(W - 6, ((ev.clientX - r.left) / r.width) * W)),
      y: Math.max(6, Math.min(H - 6, ((ev.clientY - r.top) / r.height) * H)),
    };
  }

  function onDown(i: number, ev: PointerEvent<SVGGElement>) {
    if (locked) return;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    setDrag(i);
  }

  function onMove(ev: PointerEvent<SVGGElement>) {
    if (drag === null) return;
    const p = toSvg(ev);
    setH((cur) => (drag === 0 ? [p, cur[1]] : [cur[0], p]));
  }

  function onKey(i: number, ev: KeyboardEvent) {
    if (locked) return;
    const d = ev.shiftKey ? 10 : 2;
    const mv: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
    const m = mv[ev.key];
    if (!m) return;
    ev.preventDefault();
    setH((cur) => cur.map((p, k) => (k === i ? { x: Math.max(6, Math.min(W - 6, p.x + m[0])), y: Math.max(6, Math.min(H - 6, p.y + m[1])) } : p)) as [Pt, Pt]);
  }

  // Carré d'angle droit au point D quand les droites sont perpendiculaires.
  let square: string | null = null;
  if (e.mode === "perp" && angleOk && D && Din) {
    const u = { x: Math.cos((aAB * Math.PI) / 180), y: Math.sin((aAB * Math.PI) / 180) };
    const v = { x: -u.y, y: u.x };
    const s = 10;
    square = `M${D.x + u.x * s} ${D.y + u.y * s} L${D.x + u.x * s + v.x * s} ${D.y + u.y * s + v.y * s} L${D.x + v.x * s} ${D.y + v.y * s}`;
  }

  const status = `${angleOk ? `${e.mode === "par" ? "Parallèle" : "Perpendiculaire"} à (AB) ✓` : `Pas encore ${nom}`} · ${throughC ? "passe par C ✓" : "ne passe pas par C"}`;

  const grid = Array.from({ length: W / 20 + 1 }, (_, i) => i * 20);

  return (
    <>
      <div className={styles.body}>
        <Tag icon="steps">À toi de tracer</Tag>
        <h2 className={styles.title}>Trace la {nom} à (AB) passant par C.</h2>
        <div className={styles.card} style={{ padding: 6 }}>
          <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={styles.traceSvg} role="img" aria-label={`Figure : droite (AB), point C, et ta droite. ${status}`}>
            <rect width={W} height={H} fill="#faf8ff" rx="8" />
            {grid.map((v) => (
              <g key={v} stroke="#e8e2f3" strokeWidth="1">
                <line x1={v} y1="0" x2={v} y2={H} />
                <line x1="0" y1={v} x2={W} y2={v} />
              </g>
            ))}
            {/* (AB) prolongée en pointillés, segment [AB] plein */}
            <line x1={ab1.x} y1={ab1.y} x2={ab2.x} y2={ab2.y} stroke={O} strokeWidth="1.2" strokeDasharray="4 5" opacity="0.4" />
            <line x1={e.A.x} y1={e.A.y} x2={e.B.x} y2={e.B.y} stroke="#1d2a4a" strokeWidth="2.5" />
            {[
              { p: e.A, n: "A" },
              { p: e.B, n: "B" },
            ].map(({ p, n }) => (
              <g key={n}>
                <circle cx={p.x} cy={p.y} r="4" fill="#1d2a4a" />
                <text x={p.x + (n === "A" ? -16 : 8)} y={p.y + 5} fontSize="14" fontWeight="700" fill={O}>
                  {n}
                </text>
              </g>
            ))}
            {/* Droite de l'élève */}
            <line x1={l1.x} y1={l1.y} x2={l2.x} y2={l2.y} stroke={LINE} strokeWidth="2.5" />
            {e.mode === "par" && angleOk && (
              <>
                <ParMarks p={e.A} q={e.B} />
                <ParMarks p={l1} q={l2} />
              </>
            )}
            {square && <path d={square} fill="none" stroke={O} strokeWidth="1.8" />}
            {e.mode === "perp" && D && Din && (
              <g>
                <circle cx={D.x} cy={D.y} r="3" fill={O} />
                <text x={D.x + 7} y={D.y + 16} fontSize="13" fontWeight="700" fill={O}>
                  D
                </text>
              </g>
            )}
            {/* Point C : grossit et passe au vert quand la droite y passe */}
            <circle cx={e.C.x} cy={e.C.y} r={throughC ? 7 : 5} fill={throughC ? "#2c6b55" : "#1d2a4a"} style={{ transition: "r 0.15s" }} />
            <text x={e.C.x + 9} y={e.C.y - 7} fontSize="14" fontWeight="700" fill={O}>
              C
            </text>
            {h.map((p, i) => (
              <g
                key={i}
                className={styles.handle}
                role="slider"
                tabIndex={0}
                aria-label={`Luciole ${i + 1} : à déplacer avec les flèches`}
                aria-valuetext={`x ${Math.round(p.x)}, y ${Math.round(p.y)}`}
                onPointerDown={(ev) => onDown(i, ev)}
                onPointerMove={onMove}
                onPointerUp={() => setDrag(null)}
                onPointerCancel={() => setDrag(null)}
                onKeyDown={(ev) => onKey(i, ev)}
                style={{ cursor: locked ? "default" : drag === i ? "grabbing" : "grab" }}
              >
                <circle cx={p.x} cy={p.y} r="22" fill="transparent" />
                <circle cx={p.x} cy={p.y} r="16" fill="#fff3b0" opacity="0.7" />
                <circle cx={p.x} cy={p.y} r="10" fill="#ffd84a" stroke={O} strokeWidth="2.5" />
              </g>
            ))}
          </svg>
        </div>
        <div className={styles.status} aria-live="polite">
          <Lumi humeur="pensive" size={32} halo={false} />
          <span>
            <strong>Fais glisser les deux lucioles.</strong> <span className={styles.muted}>{status}</span>
          </span>
        </div>
      </div>
      {verdict ? (
        <AnswerBanner
          ok={verdict === "ok"}
          lueurs={lueurs}
          texte={
            verdict === "ok"
              ? e.explication
              : !angleOk
                ? e.mode === "par"
                  ? "Ta droite n'est pas parallèle à (AB) : en la prolongeant, elle finirait par couper (AB). Elle doit garder le même écart partout."
                  : "Ta droite ne forme pas un angle droit avec (AB). Pense à l'équerre : un côté sur (AB), l'autre le long de ta droite."
                : "La direction est bonne, mais ta droite ne passe pas par le point C."
          }
          onAction={verdict === "ok" ? next : retry}
        />
      ) : (
        <Footer>
          <Button onClick={() => verify(angleOk && throughC)}>Vérifier</Button>
        </Footer>
      )}
    </>
  );
}
