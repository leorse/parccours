import type { Ami, Humeur } from "./types";

// Personnages des leçons, dessinés dans un repère local centré sur (0, 0).
// Même style que le parc : contours foncés épais, formes rondes.

const O = "#14102a";

/* ------------------------------------------------------------------ */
/* Les amis                                                            */
/* ------------------------------------------------------------------ */

function Brows({ humeur, y, dx = 6, color = O }: { humeur: Humeur; y: number; dx?: number; color?: string }) {
  if (humeur !== "oups" && humeur !== "pensive") return null;
  // Oups : sourcils inquiets. Pensive : un sourcil levé.
  const d = humeur === "oups" ? `M${-dx - 4} ${y - 1} l6 2 M${dx + 4} ${y - 1} l-6 2` : `M${-dx - 4} ${y} l6 0 M${dx + 4} ${y - 2} l-6 -1.5`;
  return <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />;
}

function Mouth({ humeur, y, w = 4 }: { humeur: Humeur; y: number; w?: number }) {
  const line = { fill: "none", stroke: O, strokeWidth: 2, strokeLinecap: "round" as const };
  switch (humeur) {
    case "ravie":
      return <path d={`M${-w} ${y} L${w} ${y} Q${w * 0.7} ${y + 6} 0 ${y + 6} Q${-w * 0.7} ${y + 6} ${-w} ${y} Z`} fill="#7a2a2a" stroke={O} strokeWidth="1.8" strokeLinejoin="round" />;
    case "oups":
      return <ellipse cx="0" cy={y + 2} rx="2.2" ry="2.8" fill={O} stroke="none" />;
    case "pensive":
      return <path d={`M${-w * 0.6} ${y + 2} L${w * 0.6} ${y + 0.8}`} {...line} />;
    case "calme":
      return <path d={`M${-w * 0.7} ${y + 1} Q0 ${y + 2.4} ${w * 0.7} ${y + 1}`} {...line} />;
    default:
      return <path d={`M${-w} ${y} Q0 ${y + 5} ${w} ${y}`} {...line} />;
  }
}

/** Noisette l'écureuil : roux, grande queue, tient une noisette. Pieds à (0, 0), ~90 de haut. */
export function NoisetteArt({ humeur }: { humeur: Humeur }) {
  return (
    <g stroke={O} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
      {/* Ombre */}
      <ellipse cx="2" cy="1" rx="26" ry="4" fill={O} opacity="0.15" stroke="none" />
      {/* Grande queue en virgule, avec son reflet clair */}
      <path d="M-14 -6 C-46 -4 -64 -34 -58 -60 C-54 -80 -36 -90 -22 -84 C-8 -78 -6 -64 -16 -58 C-26 -50 -24 -36 -16 -26 Z" fill="#c8682c" />
      <path d="M-36 -79 C-48 -70 -50 -54 -44 -40" fill="none" stroke="#f2a66c" strokeWidth="2.6" />
      {/* Corps en poire et ventre crème */}
      <path d="M-18 -30 C-22 -46 -10 -54 2 -52 C16 -50 22 -36 20 -18 C18 -6 10 -2 0 -2 C-12 -2 -18 -10 -18 -30 Z" fill="#d9813f" />
      <ellipse cx="5" cy="-19" rx="10" ry="15" fill="#f2d0a2" stroke="none" />
      {/* Pieds */}
      <ellipse cx="-9" cy="-3" rx="10" ry="4.4" fill="#d9733f" />
      <ellipse cx="9" cy="-3.5" rx="10" ry="4.4" fill="#d9733f" />
      {/* Oreilles pointues (sous la tête) */}
      <path d="M-6 -70 L-8 -87 L4 -76 Z" fill="#d9813f" />
      <path d="M12 -76 L20 -87 L21 -69 Z" fill="#d9813f" />
      {/* Tête ronde */}
      <circle cx="8" cy="-59" r="17.5" fill="#d9813f" />
      {/* Museau crème, nez, joue rose */}
      <ellipse cx="16" cy="-53.5" rx="8.4" ry="5.6" fill="#f2d0a2" stroke="none" />
      <circle cx="4" cy="-53.5" r="2.9" fill="#f0a090" stroke="none" />
      <circle cx="23.2" cy="-56.2" r="2" fill={O} stroke="none" />
      <circle cx="11.2" cy="-61.6" r="2.3" fill={O} stroke="none" />
      <g transform="translate(10 -66.5)">
        <Brows humeur={humeur} y={0} dx={1.5} />
      </g>
      <g transform="translate(17.4 -50.4)">
        <Mouth humeur={humeur} y={0} w={3.4} />
      </g>
      {/* La noisette tenue contre la poitrine */}
      <ellipse cx="13.6" cy="-32" rx="7.3" ry="8.6" fill="#8f5a32" />
      <path d="M9 -37 Q13.6 -40.5 18.2 -37" fill="none" stroke="#b07a4a" strokeWidth="1.6" />
    </g>
  );
}

/** Pio le pigeon voyageur : gris-bleu, cou irisé, sacoche à courrier. */
export function PioArt({ humeur }: { humeur: Humeur }) {
  return (
    <g stroke={O} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-30 -22 L-50 -14 L-30 -10 Z" fill="#6f7d99" />
      <ellipse cx="-4" cy="-24" rx="30" ry="20" fill="#8e9bb8" />
      <path d="M-24 -30 C-10 -42 10 -38 14 -24 C4 -20 -14 -20 -24 -30 Z" fill="#7584a3" />
      <path d="M-18 -30 l10 4 M-14 -24 l10 3" fill="none" stroke="#5b6886" strokeWidth="2" />
      {/* Cou irisé et tête */}
      <path d="M8 -34 C10 -46 20 -50 26 -44 L26 -28 C18 -24 10 -26 8 -34 Z" fill="#5f9c8a" />
      <path d="M12 -36 C16 -40 22 -40 24 -36" fill="none" stroke="#9a7fc4" strokeWidth="3" />
      <circle cx="22" cy="-54" r="13" fill="#8e9bb8" />
      <path d="M33 -56 L44 -52 L33 -49 Z" fill="#f0b27a" />
      <circle cx="25" cy="-57" r="3.6" fill="#ffffff" />
      <circle cx="25.6" cy="-57" r="2" fill={O} stroke="none" />
      <g transform="translate(25 -62)">
        <Brows humeur={humeur} y={0} dx={-2} />
      </g>
      <g transform="translate(34 -44)">{humeur === "contente" || humeur === "ravie" ? <path d="M-3 0 Q0 2 3 0" fill="none" strokeWidth="1.8" /> : null}</g>
      {/* Sacoche */}
      <path d="M-6 -36 L10 -10" fill="none" stroke="#7a4f2c" strokeWidth="3" />
      <rect x="-2" y="-18" width="22" height="16" rx="3" fill="#c8814a" />
      <path d="M-2 -14 L20 -14 M4 -10 l10 0" fill="none" strokeWidth="2" />
      <rect x="6" y="-12" width="6" height="5" fill="#d84a3a" strokeWidth="1.5" />
      {/* Pattes */}
      <path d="M-10 -5 L-12 0 M-12 0 l-4 1 M-12 0 l3 1 M2 -5 L0 0 M0 0 l-4 1 M0 0 l3 1" fill="none" stroke="#d9733f" strokeWidth="2.5" />
    </g>
  );
}

/** Fil l'araignée : violet foncé, grands yeux, pend à un fil. */
export function FilArt({ humeur }: { humeur: Humeur }) {
  const legs = [-1, 1].flatMap((s) => [
    `M${s * 12} -22 C${s * 26} -36 ${s * 34} -30 ${s * 38} -18`,
    `M${s * 14} -18 C${s * 30} -24 ${s * 38} -14 ${s * 40} -4`,
    `M${s * 14} -14 C${s * 28} -10 ${s * 34} 0 ${s * 34} 8`,
    `M${s * 12} -10 C${s * 20} -2 ${s * 24} 8 ${s * 22} 14`,
  ]);
  return (
    <g stroke={O} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -40 L0 -120" stroke="#ffffff" strokeWidth="1.6" opacity="0.9" />
      {legs.map((d) => (
        <path key={d} d={d} fill="none" stroke={O} strokeWidth="3" />
      ))}
      <ellipse cx="0" cy="-18" rx="17" ry="16" fill="#4b3a6b" />
      <circle cx="0" cy="-36" r="13" fill="#5a4780" />
      <ellipse cx="-5" cy="-38" rx="4.6" ry="5.4" fill="#ffffff" />
      <ellipse cx="5" cy="-38" rx="4.6" ry="5.4" fill="#ffffff" />
      <circle cx="-4.4" cy="-37" r="2.4" fill={O} stroke="none" />
      <circle cx="5.6" cy="-37" r="2.4" fill={O} stroke="none" />
      <ellipse cx="-9" cy="-30" rx="2.6" ry="1.5" fill="#e98bb0" stroke="none" />
      <ellipse cx="9" cy="-30" rx="2.6" ry="1.5" fill="#e98bb0" stroke="none" />
      <g transform="translate(0 -44.5)">
        <Brows humeur={humeur} y={0} dx={2} color="#e6dcff" />
      </g>
      <g transform="translate(0 -29)">
        <Mouth humeur={humeur} y={0} w={3} />
      </g>
    </g>
  );
}

/** Bruno le castor : brun, queue plate quadrillée, grandes dents. */
export function BrunoArt({ humeur }: { humeur: Humeur }) {
  return (
    <g stroke={O} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      {/* Queue */}
      <path d="M-14 -8 C-40 -6 -50 4 -44 8 C-36 12 -18 6 -10 0 Z" fill="#5a3b28" />
      <path d="M-40 4 L-20 -2 M-36 -2 L-30 8 M-28 -4 L-22 6" fill="none" stroke="#8a6a52" strokeWidth="1.6" />
      {/* Corps */}
      <ellipse cx="2" cy="-24" rx="20" ry="23" fill="#9b6a43" />
      <ellipse cx="4" cy="-20" rx="11" ry="14" fill="#d9b48a" />
      <ellipse cx="-6" cy="-2" rx="8" ry="4" fill="#6f4a2e" />
      <ellipse cx="12" cy="-2" rx="8" ry="4" fill="#6f4a2e" />
      {/* Tête */}
      <circle cx="-6" cy="-70" r="5" fill="#9b6a43" />
      <circle cx="16" cy="-70" r="5" fill="#9b6a43" />
      <circle cx="5" cy="-56" r="17" fill="#9b6a43" />
      <ellipse cx="7" cy="-49" rx="9" ry="7" fill="#d9b48a" />
      <circle cx="0" cy="-60" r="2.2" fill={O} stroke="none" />
      <circle cx="12" cy="-60" r="2.2" fill={O} stroke="none" />
      <ellipse cx="7" cy="-52" rx="3" ry="2.2" fill={O} stroke="none" />
      <rect x="4" y="-46" width="6" height="7" rx="1" fill="#ffffff" strokeWidth="1.8" />
      <path d="M7 -46 L7 -39" strokeWidth="1.4" />
      <g transform="translate(6 -65)">
        <Brows humeur={humeur} y={0} dx={2} />
      </g>
      {(humeur === "contente" || humeur === "ravie") && <path d="M0 -47 Q-3 -45 -4 -48 M14 -47 Q17 -45 18 -48" fill="none" strokeWidth="1.8" />}
      {/* Pattes */}
      <ellipse cx="-6" cy="-28" rx="4.5" ry="3.5" fill="#9b6a43" />
      <ellipse cx="14" cy="-28" rx="4.5" ry="3.5" fill="#9b6a43" />
    </g>
  );
}

/** Rainette la grenouille : verte, grands yeux sur le dessus de la tête. */
export function RainetteArt({ humeur }: { humeur: Humeur }) {
  return (
    <g stroke={O} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="2" cy="1" rx="28" ry="4" fill={O} opacity="0.15" stroke="none" />
      {/* Cuisses */}
      <path d="M-14 -22 C-34 -26 -36 -4 -22 -2 L-6 -3 Z" fill="#4f9e4a" />
      <path d="M18 -22 C38 -26 40 -4 26 -2 L10 -3 Z" fill="#4f9e4a" />
      {/* Corps et ventre */}
      <ellipse cx="2" cy="-22" rx="20" ry="20" fill="#6cc05a" />
      <ellipse cx="2" cy="-18" rx="12" ry="13" fill="#e4f2b8" />
      {/* Pattes avant */}
      <path d="M-8 -20 L-12 -3 M-12 -3 l-6 1 M-12 -3 l1 3 M12 -20 L16 -3 M16 -3 l6 1 M16 -3 l-1 3" fill="none" />
      {/* Tête large et yeux */}
      <ellipse cx="2" cy="-47" rx="23" ry="16" fill="#6cc05a" />
      <circle cx="-9" cy="-62" r="9" fill="#6cc05a" />
      <circle cx="13" cy="-62" r="9" fill="#6cc05a" />
      <circle cx="-9" cy="-62" r="5.6" fill="#ffffff" strokeWidth="1.6" />
      <circle cx="13" cy="-62" r="5.6" fill="#ffffff" strokeWidth="1.6" />
      <circle cx="-8" cy="-61.5" r="2.7" fill={O} stroke="none" />
      <circle cx="13.5" cy="-61.5" r="2.7" fill={O} stroke="none" />
      <ellipse cx="-13" cy="-44" rx="3.6" ry="2.4" fill="#f0a090" stroke="none" />
      <ellipse cx="17" cy="-44" rx="3.6" ry="2.4" fill="#f0a090" stroke="none" />
      <g transform="translate(2 -71)">
        <Brows humeur={humeur} y={0} dx={7} />
      </g>
      <g transform="translate(2 -45)">
        <Mouth humeur={humeur} y={0} w={9} />
      </g>
    </g>
  );
}

export const AMIS: Record<Ami, { nom: string; Art: typeof NoisetteArt; avatarBg: string; tete: [number, number] }> = {
  noisette: { nom: "Noisette", Art: NoisetteArt, avatarBg: "#fbe3c8", tete: [5, -54] },
  pio: { nom: "Pio", Art: PioArt, avatarBg: "#e1e7f2", tete: [24, -54] },
  fil: { nom: "Fil", Art: FilArt, avatarBg: "#e7e0f4", tete: [0, -36] },
  bruno: { nom: "Bruno", Art: BrunoArt, avatarBg: "#efe2d0", tete: [5, -56] },
  rainette: { nom: "Rainette", Art: RainetteArt, avatarBg: "#e1f0d4", tete: [2, -52] },
};

/** Tête de l'ami dans une pastille ronde (fil de discussion). */
export function AmiAvatar({ ami, humeur = "contente", size = 40, className }: { ami: Ami; humeur?: Humeur; size?: number; className?: string }) {
  const a = AMIS[ami];
  const [cx, cy] = a.tete;
  return (
    <svg viewBox={`${cx - 32} ${cy - 32} 64 64`} width={size} height={size} className={className} aria-hidden="true" style={{ flex: "none" }}>
      <clipPath id={`av-${ami}`}>
        <circle cx={cx} cy={cy} r="30" />
      </clipPath>
      <circle cx={cx} cy={cy} r="30" fill={a.avatarBg} />
      <g clipPath={`url(#av-${ami})`}>
        <a.Art humeur={humeur} />
      </g>
      <circle cx={cx} cy={cy} r="30" fill="none" stroke={O} strokeWidth="3.4" />
    </svg>
  );
}
