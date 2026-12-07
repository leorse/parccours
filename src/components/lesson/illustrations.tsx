"use client";

import { useState } from "react";
import styles from "./lesson.module.css";
import type { Illustration } from "./types";
import { Button, Rich } from "./ui";

const O = "#14102a";

/** Petite luciole (rangements) : jaune, ou orange quand elle reste seule. */
function Firefly({ x, y, alone = false }: { x: number; y: number; alone?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={O} strokeWidth="1.6">
      <ellipse cx="-5" cy="-7" rx="5" ry="3.4" fill="#fff" transform="rotate(-30 -5 -7)" />
      <ellipse cx="5" cy="-7" rx="5" ry="3.4" fill="#fff" transform="rotate(30 5 -7)" />
      <circle r="8" fill={alone ? "#ef8a4c" : "#ffd84a"} />
      <circle cx="-2.6" cy="-0.5" r="1.1" fill={O} stroke="none" />
      <circle cx="2.6" cy="-0.5" r="1.1" fill={O} stroke="none" />
      <path d="M-2.5 2.5 Q0 4.5 2.5 2.5" fill="none" strokeWidth="1.3" />
    </g>
  );
}

function Lucioles({ total, parRangee, legende, calcul }: { total: number; parRangee: number; legende: string; calcul: string }) {
  const full = Math.floor(total / parRangee);
  const rest = total % parRangee;
  const rows = full + (rest ? 1 : 0);
  const gap = 34;
  const w = parRangee * gap + 20;
  const h = rows * 30 + 10;
  return (
    <div className={`${styles.card} ${styles.cardCenter}`}>
      <svg viewBox={`0 0 ${w} ${h}`} className={styles.figure} style={{ maxWidth: Math.min(300, w * 1.3), margin: "0 auto" }} role="img" aria-label={`${total} lucioles rangées par ${parRangee}`}>
        {Array.from({ length: rows }, (_, r) => {
          const isFull = r < full;
          const y = 20 + r * 30;
          return (
            <g key={r}>
              {isFull && <rect x="4" y={y - 13} width={w - 8} height="26" rx="13" fill="#e2ecef" stroke={O} strokeWidth="1.5" strokeDasharray="4 3" />}
              {Array.from({ length: parRangee }, (_, c) => {
                const x = 10 + gap / 2 + c * gap;
                if (isFull || c < rest) return <Firefly key={c} x={x} y={y + 2} alone={!isFull} />;
                return <circle key={c} cx={x} cy={y} r="7" fill="none" stroke="#b9ae96" strokeWidth="1.5" strokeDasharray="3 3" />;
              })}
            </g>
          );
        })}
      </svg>
      <div style={{ fontFamily: "var(--font-fredoka)", fontSize: 17, marginTop: 6 }}>
        <Rich text={legende} />
      </div>
      <div className={styles.muted}>
        <Rich text={calcul} />
      </div>
    </div>
  );
}

function Rangements({ ok, ko, n }: { ok: number[]; ko: number[]; n: number }) {
  const all = [...ok.map((v) => ({ v, ko: false })), ...ko.map((v) => ({ v, ko: true }))].sort((a, b) => a.v - b.v);
  return (
    <div>
      <div className={styles.sectionLabel} style={{ marginBottom: 6 }}>
        Les rangements qui marchent pour {n}
      </div>
      <div className={styles.numChips}>
        {all.map(({ v, ko: bad }) => (
          <span key={v} className={styles.numChip} data-ko={bad} aria-label={bad ? `${v} ne marche pas` : `${v} marche`}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

const PAIR_COLORS = ["#4f6fd8", "#d9733f", "#9b6ad8", "#3f6b5a", "#e7b81f", "#d9667f"];

function Paires({ n }: { n: number }) {
  const pairs: [number, number][] = [];
  const skips: number[] = [];
  for (let a = 1; a * a <= n; a++) {
    if (n % a === 0) pairs.push([a, n / a]);
    else skips.push(a);
  }
  const [shown, setShown] = useState(1);
  const divisors = [...new Set(pairs.flat())].sort((a, b) => a - b);
  const W = 330;
  const step = (W - 30) / (divisors.length - 1);
  const xOf = (v: number) => 15 + divisors.indexOf(v) * step;
  const baseY = 112;
  // Lignes de la liste : paires et nombres qui ne marchent pas, dans l'ordre.
  const rows: ({ k: "pair"; i: number; a: number; b: number } | { k: "skip"; a: number })[] = [];
  for (let a = 1; a * a <= n; a++) {
    const i = pairs.findIndex((p) => p[0] === a);
    rows.push(i >= 0 ? { k: "pair", i, a, b: n / a } : { k: "skip", a });
  }
  const visiblePairs = Math.min(shown, pairs.length);
  const lastShownA = pairs[visiblePairs - 1][0];
  return (
    <>
      <div className={styles.card} style={{ padding: "10px 8px" }}>
        <svg viewBox={`0 0 ${W} 132`} className={styles.figure} role="img" aria-label={`Les diviseurs de ${n} reliés par paires`}>
          {pairs.slice(0, visiblePairs).map(([a, b], i) => {
            const x1 = xOf(a);
            const x2 = xOf(b);
            const r = (x2 - x1) / 2;
            const color = PAIR_COLORS[i % PAIR_COLORS.length];
            return a === b ? (
              <ellipse key={a} cx={x1} cy={baseY - 24} rx="7" ry="14" fill="none" stroke={color} strokeWidth="3" />
            ) : (
              <path key={a} d={`M${x1} ${baseY - 12} A${r} ${Math.min(r, 90)} 0 0 1 ${x2} ${baseY - 12}`} fill="none" stroke={color} strokeWidth="3" />
            );
          })}
          {divisors.map((v) => {
            const isSquare = v * v === n;
            return (
              <g key={v} transform={`translate(${xOf(v)} ${baseY})`}>
                <rect x="-15" y="-12" width="30" height="24" rx="6" fill={isSquare && visiblePairs === pairs.length ? "#ffd84a" : "#ffffff"} stroke={O} strokeWidth="2" />
                <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={O} fontFamily="var(--font-fredoka), sans-serif">
                  {v}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ul className={styles.pairList}>
        {rows
          .filter((r) => r.a <= lastShownA)
          .map((r) =>
            r.k === "pair" ? (
              <li key={r.a}>
                <i style={{ background: PAIR_COLORS[r.i % PAIR_COLORS.length] }} />
                {n} = {r.a} × {r.b}
                {r.a === r.b && <span className={styles.stop}>ILS SE REJOIGNENT · STOP</span>}
              </li>
            ) : (
              <li key={r.a} className={styles.skip}>
                {r.a} : {n} ÷ {r.a} ne tombe pas juste
              </li>
            ),
          )}
      </ul>
      {visiblePairs < pairs.length && (
        <Button small variant="light" onClick={() => setShown((s) => s + 1)}>
          Paire suivante
        </Button>
      )}
    </>
  );
}

function TroisCas() {
  const fig = {
    sec: (
      <svg viewBox="0 0 88 64" aria-hidden="true">
        <line x1="10" y1="14" x2="78" y2="50" stroke="#4b3a6b" strokeWidth="2.5" />
        <line x1="10" y1="50" x2="78" y2="14" stroke="#4b3a6b" strokeWidth="2.5" />
        <circle cx="44" cy="32" r="3.5" fill="#ffd84a" stroke={O} strokeWidth="1.5" />
      </svg>
    ),
    perp: (
      <svg viewBox="0 0 88 64" aria-hidden="true">
        <line x1="10" y1="34" x2="78" y2="34" stroke="#4b3a6b" strokeWidth="2.5" />
        <line x1="44" y1="6" x2="44" y2="60" stroke="#4b3a6b" strokeWidth="2.5" />
        <path d="M44 26 L52 26 L52 34" fill="none" stroke={O} strokeWidth="1.8" />
      </svg>
    ),
    par: (
      <svg viewBox="0 0 88 64" aria-hidden="true">
        <line x1="8" y1="22" x2="80" y2="14" stroke="#4b3a6b" strokeWidth="2.5" />
        <line x1="8" y1="50" x2="80" y2="42" stroke="#4b3a6b" strokeWidth="2.5" />
        <path d="M30 14 l4 10 M34 14 l4 10 M50 40 l4 10 M54 40 l4 10" stroke={O} strokeWidth="1.5" transform="translate(0 -1)" />
      </svg>
    ),
  };
  const rows = [
    { f: fig.sec, t: "Sécantes", d: "Elles se coupent en un point." },
    { f: fig.perp, t: "Perpendiculaires", d: "Elles se coupent en formant un angle droit.", n: "On note (d) ⊥ (d')" },
    { f: fig.par, t: "Parallèles", d: "Elles ne se coupent jamais, même très loin.", n: "On note (d) // (d')" },
  ];
  return (
    <>
      {rows.map((r) => (
        <div key={r.t} className={`${styles.card} ${styles.caseRow}`}>
          {r.f}
          <div>
            <strong>{r.t}</strong>
            <p>{r.d}</p>
            {r.n && <small>{r.n}</small>}
          </div>
        </div>
      ))}
    </>
  );
}

function CarreBinome() {
  return (
    <div className={`${styles.card} ${styles.cardCenter}`}>
      <svg viewBox="0 0 260 210" className={styles.figure} style={{ maxWidth: 300, margin: "0 auto" }} role="img" aria-label="Le carré de côté x + 3 découpé en x², deux rectangles 3x et 9">
        <g fontFamily="var(--font-fredoka), sans-serif" fontWeight="600" fill={O} textAnchor="middle">
          <text x="110" y="14" fontSize="13">x</text>
          <text x="207" y="14" fontSize="13">3</text>
          <text x="20" y="100" fontSize="13">x</text>
          <text x="20" y="183" fontSize="13">3</text>
        </g>
        <g stroke={O} strokeWidth="2.5">
          <rect x="40" y="22" width="140" height="140" fill="#f8ead6" />
          <rect x="180" y="22" width="52" height="140" fill="#efb48c" />
          <rect x="40" y="162" width="140" height="44" fill="#efb48c" />
          <rect x="180" y="162" width="52" height="44" fill="#ffd84a" />
        </g>
        <g fontFamily="var(--font-fredoka), sans-serif" fontWeight="600" fill={O} textAnchor="middle" fontSize="20">
          <text x="110" y="98">x²</text>
          <text x="206" y="98">3x</text>
          <text x="110" y="191">3x</text>
          <text x="206" y="191">9</text>
        </g>
      </svg>
      <div style={{ fontFamily: "var(--font-fredoka)", fontSize: 18, lineHeight: 1.5 }}>
        (x + 3)² = x² + <span className={styles.kw} style={{ background: "#efb48c" }}>3x + 3x</span> + 9
        <br />= x² + 6x + 9
      </div>
    </div>
  );
}

function Identites() {
  const ids = [
    { n: 1, c: "#ffd84a", f: "(a + b)² = a² + 2ab + b²" },
    { n: 2, c: "#efb48c", f: "(a − b)² = a² − 2ab + b²" },
    { n: 3, c: "#ffffff", f: "(a − b)(a + b) = a² − b²" },
  ];
  return (
    <>
      {ids.map((i) => (
        <div key={i.n} className={`${styles.card} ${styles.identity}`}>
          <small>
            <span className={styles.num} style={{ background: i.c, width: 22, height: 22, fontSize: 11 }}>
              {i.n}
            </span>
            Identité n°{i.n}
          </small>
          <div>{i.f}</div>
        </div>
      ))}
      <div className={styles.twoCols}>
        <div>Produit → somme : on développe</div>
        <div>Somme → produit : on factorise</div>
      </div>
    </>
  );
}

function Frise({ items }: { items: Extract<Illustration, { k: "frise" }>["items"] }) {
  return (
    <div className={styles.card}>
      <div className={styles.legend}>
        <span>
          <i style={{ background: "#d9733f" }} /> L&apos;Axe avance
        </span>
        <span>
          <i style={{ background: "#4a5a73" }} /> Les Alliés l&apos;emportent
        </span>
      </div>
      <ol className={styles.timeline}>
        {items.map((it) => (
          <li key={it.annee + it.quand}>
            <span className={styles.year} style={{ background: it.camp === "axe" ? "#c8622a" : "#4a5a73" }}>
              {it.annee}
            </span>
            <span>
              <span className={styles.sectionLabel} style={{ display: "block" }}>
                {it.quand}
              </span>
              {it.texte}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Les puissances                                                      */
/* ------------------------------------------------------------------ */

function Nenuphars({ facteur, jours }: { facteur: number; jours: number }) {
  const [jour, setJour] = useState(1);
  const n = facteur ** jour;
  const cols = Math.ceil(Math.sqrt(n * 2));
  const rows = Math.ceil(n / cols);
  const cell = Math.min(40, 300 / cols);
  return (
    <div className={`${styles.card} ${styles.cardCenter}`}>
      <svg viewBox={`0 0 ${cols * cell} ${rows * cell}`} className={styles.figure} style={{ maxWidth: cols * cell, margin: "0 auto" }} role="img" aria-label={`Jour ${jour} : ${n} nénuphars`}>
        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`translate(${(i % cols) * cell + cell / 2} ${Math.floor(i / cols) * cell + cell / 2}) scale(${cell / 40})`}>
            <path d="M0 0 L17 -4 A18 13 0 1 0 17.5 2.5 Z" fill="#4fa05c" stroke={O} strokeWidth="2" strokeLinejoin="round" />
            <path d="M0 0 L-13 -3 M0 0 L-6 8 M0 0 L-3 -9 M0 0 L9 8" stroke="#2f6e40" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <div style={{ fontFamily: "var(--font-fredoka)", fontSize: 18, margin: "8px 0" }}>
        Jour {jour} : {Array(jour).fill(facteur).join(" × ")}
        {jour > 1 && ` = ${n}`}
      </div>
      <Button small variant="light" onClick={() => setJour(jour < jours ? jour + 1 : 1)}>
        {jour < jours ? "Jour suivant" : "Revoir depuis le début"}
      </Button>
    </div>
  );
}

function Anatomie({ base, exposant }: { base: number; exposant: number }) {
  return (
    <div className={`${styles.card} ${styles.cardCenter}`}>
      <div className={styles.anatomie}>
        {base}
        <sup>{exposant}</sup>
      </div>
      <p style={{ margin: "4px 0" }}>
        <strong>{base}</strong> est la <mark className={styles.kw}>base</mark> : le nombre répété.
      </p>
      <p style={{ margin: "4px 0 8px" }}>
        <strong>{exposant}</strong> est l&apos;<mark className={styles.kw}>exposant</mark> : le nombre de facteurs.
      </p>
      <div style={{ fontFamily: "var(--font-fredoka)", fontSize: 20 }}>{Array(exposant).fill(base).join(" × ")}</div>
    </div>
  );
}

/** Grand cube découpé en petits cubes, vu en perspective. */
function CubeDessin({ n, size }: { n: number; size: number }) {
  const c = size / n;
  const D = size * 0.45;
  const d = D / n;
  const lines = Array.from({ length: n + 1 }, (_, i) => i);
  return (
    <svg viewBox={`-2 -2 ${size + D + 4} ${size + D + 4}`} width={size + D} height={size + D} role="img" aria-label={`Un cube de ${n} petits cubes par arête`}>
      <g stroke={O} strokeWidth="1.4" strokeLinejoin="round">
        <path d={`M0 ${D} L${D} 0 L${size + D} 0 L${size} ${D} Z`} fill="#f8ead6" />
        <path d={`M${size} ${D} L${size + D} 0 L${size + D} ${size} L${size} ${size + D} Z`} fill="#efb48c" />
        <rect x="0" y={D} width={size} height={size} fill="#ffd84a" />
        {lines.map((i) => (
          <path
            key={i}
            fill="none"
            d={`M${i * c} ${D} v${size} M0 ${D + i * c} h${size} M${i * c} ${D} l${D} ${-D} M${i * d} ${D - i * d} h${size} M${size + i * d} ${D - i * d} v${size} M${size} ${D + i * c} l${D} ${-D}`}
          />
        ))}
      </g>
    </svg>
  );
}

function CarreCube({ cote }: { cote: number }) {
  const c = 90 / cote;
  return (
    <div className={styles.card}>
      <div className={styles.carreCube}>
        <figure>
          <svg viewBox="-2 -2 94 94" width="94" height="94" role="img" aria-label={`Un carré de côté ${cote}`}>
            {Array.from({ length: cote * cote }, (_, i) => (
              <rect key={i} x={(i % cote) * c} y={Math.floor(i / cote) * c} width={c} height={c} fill="#ffd84a" stroke={O} strokeWidth="1.5" />
            ))}
          </svg>
          <figcaption>
            {cote}
            <sup>2</sup> = {cote ** 2}
            <br />« {cote} au carré »
          </figcaption>
        </figure>
        <figure>
          <CubeDessin n={cote} size={66} />
          <figcaption>
            {cote}
            <sup>3</sup> = {cote ** 3}
            <br />« {cote} au cube »
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

/** Arbre du secret : seuls les deux premiers tours sont dessinés, la suite se devine. */
function Arbre({ branches, tours }: { branches: number; tours: number }) {
  const niveaux = [1, branches, branches ** 2];
  const x = (k: number, n: number) => ((k + 0.5) * 320) / n;
  return (
    <div className={`${styles.card} ${styles.cardCenter}`}>
      <svg viewBox="0 0 320 130" className={styles.figure} role="img" aria-label={`Chacun le dit à ${branches} nouvelles personnes`}>
        {niveaux.slice(1).map((n, l) => Array.from({ length: n }, (_, k) => <line key={`${l}-${k}`} x1={x(Math.floor(k / branches), niveaux[l])} y1={16 + l * 48} x2={x(k, n)} y2={64 + l * 48} stroke={O} strokeWidth="1.2" />))}
        {niveaux.map((n, l) => Array.from({ length: n }, (_, k) => <circle key={`${l}-${k}`} cx={x(k, n)} cy={16 + l * 48} r={l === 2 ? Math.min(6, 140 / n) : 9} fill={l ? "#ffd84a" : "#6cc05a"} stroke={O} strokeWidth="1.2" />))}
      </svg>
      <div className={styles.muted}>{tours > 2 ? `… et ainsi de suite jusqu'au tour ${tours}.` : "Un tour par rangée."}</div>
    </div>
  );
}

function Coffres({ n }: { n: number }) {
  return (
    <div className={`${styles.card} ${styles.cardCenter}`}>
      <div className={styles.coffres}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i}>Coffre {i + 1}</span>
        ))}
      </div>
      <div className={styles.muted}>
        Dans chaque coffre : {n} sacs. Dans chaque sac : {n} billes.
      </div>
    </div>
  );
}

export function IllustrationView({ ill }: { ill: Illustration }) {
  switch (ill.k) {
    case "lucioles":
      return <Lucioles {...ill} />;
    case "rangements":
      return <Rangements {...ill} />;
    case "paires":
      return <Paires n={ill.n} />;
    case "trois-cas":
      return <TroisCas />;
    case "carre-binome":
      return <CarreBinome />;
    case "identites":
      return <Identites />;
    case "nenuphars":
      return <Nenuphars facteur={ill.facteur} jours={ill.jours} />;
    case "anatomie":
      return <Anatomie base={ill.base} exposant={ill.exposant} />;
    case "carre-cube":
      return <CarreCube cote={ill.cote} />;
    case "arbre":
      return <Arbre branches={ill.branches} tours={ill.tours} />;
    case "coffres":
      return <Coffres n={ill.n} />;
    case "cube":
      return (
        <div className={`${styles.card} ${styles.cardCenter}`}>
          <CubeDessin n={ill.arete} size={130} />
        </div>
      );
    case "frise":
      return <Frise items={ill.items} />;
    case "texte":
      return (
        <div className={styles.card}>
          <Rich text={ill.texte} />
        </div>
      );
    case "archive":
      return (
        <div className={styles.archive}>
          <b>DOCUMENT D&apos;ARCHIVE</b>
          {ill.texte}
        </div>
      );
  }
}

/** Figure de géométrie à reconnaître (QCM). */
export function GeoFigure({ kind }: { kind: "perp" | "par" | "sec" }) {
  const grid = Array.from({ length: 13 }, (_, i) => i * 25);
  return (
    <div className={styles.card} style={{ padding: 8 }}>
      <svg viewBox="0 0 300 180" className={styles.figure} role="img" aria-label="Deux droites (d) et (d')">
        <rect width="300" height="180" fill="#faf8ff" />
        {grid.map((v) => (
          <g key={v} stroke="#e6e0f2" strokeWidth="1">
            <line x1={v} y1="0" x2={v} y2="180" />
            {v <= 180 && <line x1="0" y1={v} x2="300" y2={v} />}
          </g>
        ))}
        {kind === "perp" && (
          <>
            <line x1="30" y1="150" x2="270" y2="40" stroke="#4b3a6b" strokeWidth="2.5" />
            <line x1="113.7" y1="15.8" x2="184" y2="169" stroke="#4b3a6b" strokeWidth="2.5" />
            <path d="M158.2 91.2 L162 99.4 L153.8 103.2" fill="none" stroke={O} strokeWidth="1.6" />
            <text x="250" y="34" fontSize="13" fontWeight="700" fill={O}>(d)</text>
            <text x="118" y="22" fontSize="13" fontWeight="700" fill={O}>(d&apos;)</text>
          </>
        )}
        {kind === "par" && (
          <>
            <line x1="20" y1="60" x2="280" y2="30" stroke="#4b3a6b" strokeWidth="2.5" />
            <line x1="20" y1="150" x2="280" y2="120" stroke="#4b3a6b" strokeWidth="2.5" />
            <text x="250" y="24" fontSize="13" fontWeight="700" fill={O}>(d)</text>
            <text x="250" y="114" fontSize="13" fontWeight="700" fill={O}>(d&apos;)</text>
          </>
        )}
        {kind === "sec" && (
          <>
            <line x1="20" y1="40" x2="280" y2="140" stroke="#4b3a6b" strokeWidth="2.5" />
            <line x1="20" y1="150" x2="280" y2="60" stroke="#4b3a6b" strokeWidth="2.5" />
            <text x="250" y="132" fontSize="13" fontWeight="700" fill={O}>(d)</text>
            <text x="250" y="56" fontSize="13" fontWeight="700" fill={O}>(d&apos;)</text>
          </>
        )}
      </svg>
    </div>
  );
}
