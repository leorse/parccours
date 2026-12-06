// Décor dessiné partagé par le parc et les écrans de leçon :
// arbres, buissons, touffes d'herbe et réverbère (couleur de lumière paramétrable).

export const PARK_OUTLINE = "#22301b";
export const POST = "#2b2b3a";
const TRUNK = "#8a5a3a";

type TreeProps = { x: number; y: number; s: number; outline?: string };

export function RoundTree({ x, y, s, crown, light, outline = PARK_OUTLINE }: TreeProps & { crown: string; light: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={outline} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="2" rx="24" ry="6" fill={outline} opacity="0.18" stroke="none" />
      <path d="M-4 0 L-3 -26 L3 -26 L4 0 Z" fill={TRUNK} strokeWidth="2" />
      <path
        d="M-26 -34 C-34 -50 -20 -66 -6 -62 C0 -76 22 -72 24 -58 C36 -52 34 -32 22 -28 C14 -18 -14 -18 -26 -34 Z"
        fill={crown}
        strokeWidth="2.5"
      />
      <path d="M-14 -48 C-10 -54 -2 -54 0 -48 M8 -56 C12 -60 18 -58 18 -52 M-4 -36 C0 -40 8 -40 10 -34" fill="none" stroke={light} strokeWidth="2.5" />
    </g>
  );
}

export function Birch({ x, y, s, crown, outline = PARK_OUTLINE }: TreeProps & { crown: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={outline} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="2" rx="22" ry="6" fill={outline} opacity="0.18" stroke="none" />
      <path
        d="M-24 -40 C-30 -56 -16 -72 -2 -66 C6 -80 26 -72 24 -56 C34 -46 28 -30 16 -30 C6 -22 -16 -26 -24 -40 Z"
        fill={crown}
        strokeWidth="2.5"
      />
      <path d="M-3 0 L-2 -50 L2 -50 L3 0 Z" fill="#f4f1e8" strokeWidth="2" />
      <path d="M-2 -12 l3 0 M-1 -24 l3 0 M-2 -36 l2 0" stroke={outline} strokeWidth="1.6" />
    </g>
  );
}

export function ConeTree({ x, y, s, fill, outline = PARK_OUTLINE }: TreeProps & { fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={outline} strokeLinecap="round">
      <ellipse cx="0" cy="2" rx="16" ry="5" fill={outline} opacity="0.18" stroke="none" />
      <path d="M0 -76 C14 -76 20 -38 18 -20 C16 -8 -16 -8 -18 -20 C-20 -38 -14 -76 0 -76 Z" fill={fill} strokeWidth="2.5" />
      <path d="M0 2 L0 -50 M0 -28 L-9 -38 M0 -36 L8 -45" fill="none" strokeWidth="2.2" />
    </g>
  );
}

export function Bush({ x, y, s, fill, light, outline = PARK_OUTLINE }: TreeProps & { fill: string; light: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-26 0 C-32 -12 -20 -22 -10 -16 C-6 -28 12 -28 13 -16 C22 -22 32 -12 26 0 Z"
        fill={fill}
        stroke={outline}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M-12 -8 c3 -3 6 -3 8 0 M6 -12 c3 -3 6 -3 8 0" fill="none" stroke={light} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export function Tuft({ x, y, outline = PARK_OUTLINE }: { x: number; y: number; outline?: string }) {
  return (
    <path
      d={`M${x - 5} ${y} l-2 -8 M${x - 1} ${y} l0 -10 M${x + 3} ${y} l3 -8`}
      stroke={outline}
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.55"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Réverbère                                                           */
/* ------------------------------------------------------------------ */

export type LampState = "on" | "off" | "next";

/** Couleur du verre éteint. */
export const GLASS_OFF = "#565a70";

type LightProps = {
  state: LampState;
  /** Couleur du verre allumé (jaune par défaut ; blanc pour le platine). */
  glass?: string;
  /** Classe du clignotement de la prochaine leçon. */
  flickerClassName?: string;
  /** Classe et style du scintillement de flamme d'un réverbère allumé. */
  candleClassName?: string;
  candleStyle?: React.CSSProperties;
};

export function Lantern({ x, y, s = 1, state, glass = "#fff1a8", flickerClassName, candleClassName, candleStyle }: { x: number; y: number; s?: number } & LightProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 0 L0 -7 L9 0 Z" fill={POST} />
      {/* Verre éteint, puis verre allumé par-dessus (clignotant pour la prochaine leçon) */}
      <path d="M-6 0 L6 0 L7.5 13 L-7.5 13 Z" fill={GLASS_OFF} stroke={POST} strokeWidth="2" />
      {state !== "off" && (
        <path d="M-6 0 L6 0 L7.5 13 L-7.5 13 Z" fill={glass} stroke={POST} strokeWidth="2" className={state === "next" ? flickerClassName : candleClassName} style={state === "on" ? candleStyle : undefined} />
      )}
      <path d="M-8 13 L8 13 L6 16 L-6 16 Z" fill={POST} />
    </g>
  );
}

export function Lamp({
  x,
  y,
  double,
  state,
  glass,
  glowFill,
  flickerClassName,
  candleClassName,
  candleStyle,
  outline = PARK_OUTLINE,
}: { x: number; y: number; double: boolean; glowFill: string; outline?: string } & LightProps) {
  const lanterns = double
    ? [
        { x: -16, y: -60, s: 0.85 },
        { x: 16, y: -60, s: 0.85 },
      ]
    : [{ x: 0, y: -74, s: 1 }];

  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="1" rx="10" ry="3.5" fill={outline} opacity="0.25" />
      <path d="M-6 0 L6 0 L3.5 -7 L-3.5 -7 Z" fill={POST} />
      <line x1="0" y1="-7" x2="0" y2={double ? -70 : -60} stroke={POST} strokeWidth="3.5" strokeLinecap="round" />
      {double && (
        <>
          <path d="M0 -62 C-4 -70 -14 -70 -16 -62 M0 -62 C4 -70 14 -70 16 -62" fill="none" stroke={POST} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="0" cy="-73" r="3" fill={POST} />
        </>
      )}
      {state !== "off" &&
        lanterns.map((l, i) => (
          <circle key={i} cx={l.x} cy={l.y + 7} r="20" fill={glowFill} className={state === "next" ? flickerClassName : candleClassName} style={state === "on" ? candleStyle : undefined} />
        ))}
      {lanterns.map((l, i) => (
        <Lantern key={i} x={l.x} y={l.y} s={l.s} state={state} glass={glass} flickerClassName={flickerClassName} candleClassName={candleClassName} candleStyle={candleStyle} />
      ))}
    </g>
  );
}
