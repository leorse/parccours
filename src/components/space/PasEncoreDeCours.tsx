// Étiquette « Pas encore de cours », dans le style des étiquettes de leçon (« COURS »),
// à poser dans un <svg> sur une planète, un continent ou un panneau vide.

export const PAS_ENCORE = "Pas encore de cours";

const W = 190;
const H = 26;
const TEXTE = 146;

/** Largeur occupée à l'échelle donnée. */
export const largeurEtiquette = (echelle: number) => W * echelle;

/** (x, y) : centre de l'étiquette. */
export function PasEncoreDeCours({ x = 0, y = 0, echelle = 1 }: { x?: number; y?: number; echelle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${echelle})`} aria-hidden="true" pointerEvents="none">
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={H / 2} fill="#e2ecef" stroke="#14102a" strokeWidth="2" />
      <path
        d="M3 5 C7 4 10 5 12 7 C14 5 17 4 21 5 L21 19 C17 18 14 19 12 20 C10 19 7 18 3 19 Z M12 7 L12 20"
        transform={`translate(${-W / 2 + 11} -7.5) scale(0.62)`}
        fill="none"
        stroke="#1d2a4a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={-W / 2 + 32} y="4.3" fontSize="12" fontWeight="600" fill="#1d2a4a" textLength={TEXTE} lengthAdjust="spacingAndGlyphs" style={{ fontFamily: "var(--font-fredoka), sans-serif" }}>
        {PAS_ENCORE.toUpperCase()}
      </text>
    </g>
  );
}
