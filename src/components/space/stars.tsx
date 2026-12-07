// Récompenses des réverbères : un halo en forme d'étoiles (1, 2 ou 3), et une grosse étoile platine pour le meilleur niveau.

function etoile(R: number) {
  const pts = Array.from({ length: 10 }, (_, k) => {
    const a = ((-90 + 36 * k) * Math.PI) / 180;
    const r = k % 2 ? R * 0.46 : R;
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join(" L")} Z`;
}

/** Écrasement vertical des figures posées au sol. */
const PERSPECTIVE = 0.62;

// Position (x, y) et rayon de chaque étoile, selon leur nombre.
const DISPOSITION: Record<string, [number, number, number][]> = {
  /** Niveau maximal : une seule étoile, plus grosse. */
  platine: [[0, 0, 52]],
  1: [[0, 0, 38]],
  2: [
    [-22, 4, 26],
    [22, -4, 26],
  ],
  3: [
    [-42, 6, 22],
    [0, -6, 25],
    [42, 6, 22],
  ],
};

/**
 * Halo lumineux en forme d'étoiles, projeté sur le sol au pied d'un réverbère :
 * les étoiles sont écrasées verticalement (perspective) et translucides.
 */
export function HaloEtoiles({ n, x, y, s = 1, className }: { n: 1 | 2 | 3 | "platine"; x: number; y: number; s?: number; className?: string }) {
  const platine = n === "platine";
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * PERSPECTIVE})`} className={className} aria-hidden="true">
      <defs>
        <filter id="etoile-douce" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <filter id="etoile-platine" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>
      {DISPOSITION[n].map(([dx, dy, R], i) => (
        <g key={dx} transform={`translate(${dx} ${dy * 1.6}) rotate(${[-12, 8, -6][i % 3]})`} filter={platine ? "url(#etoile-platine)" : "url(#etoile-douce)"}>
          <path d={etoile(R)} fill={platine ? "#EDECEB" : "#ffe36a"} stroke={platine ? "#EDECEB" : "#ffe36a"} strokeWidth="9" strokeLinejoin="round" opacity={platine ? 0.9 : 0.5} />
          <path d={etoile(R)} fill={platine ? "#FBFBFB" : "#fff8c4"} stroke={platine ? "#FBFBFB" : "#fff8c4"} strokeWidth="3" strokeLinejoin="round" opacity={platine ? 0.6 : 0.78} />
        </g>
      ))}
    </g>
  );
}

