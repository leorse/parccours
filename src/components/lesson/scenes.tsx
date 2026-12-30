import { useContext } from "react";
import { LampView, ParkLamp } from "../park/LampView";
import { landPalette, mix } from "../space/color";
import { Bush, ConeTree, Lamp, RoundTree, Lantern } from "../space/decor";
import { GribouilleArt } from "../mascot/Gribouille";
import { AMIS } from "./characters";
import { HaloEtoiles } from "../space/stars";
import { LUMIERES_10 } from "../evaluation/lueurs";
import { LIGHTS } from "../exam/rewards";
import type { Ami, Humeur } from "./types";
import styles from "./lesson.module.css";

const O = "#14102a";

function Defs({ glow = "#fff3b0" }: { glow?: string }) {
  return (
    <>
      <defs>
        <radialGradient id="scene-glow">
          <stop offset="0" stopColor={glow} stopOpacity="0.95" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="scene-pool">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset="0.55" stopColor="#fff7c2" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
        </radialGradient>
      </defs>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Le parc : ouverture et bilan                                        */
/* ------------------------------------------------------------------ */

/**
 * Scène du parc avec le réverbère de la leçon (qui clignote, ou allumé au bilan).
 * `niveau` : récompense déjà obtenue (0 éteint, 1 à 3 étoiles, 4 platine), montrée comme dans le parc.
 */
export function ParkScene({ ground, lit: litProp, humeur = "contente", tall = false, niveau }: { ground: string; lit: boolean; humeur?: Humeur; tall?: boolean; niveau?: number }) {
  const lamp = useContext(ParkLamp);
  const land = landPalette(ground);
  const note = niveau !== undefined;
  const lit = note || litProp;
  const reward = note ? LIGHTS[LUMIERES_10[niveau]] : null;
  // Milieu du sentier à hauteur du réverbère : les étoiles y sont centrées.
  const halo = tall ? { x: 197, y: 204 } : { x: 196, y: 140 };
  const h = tall ? 300 : 210;
  // Ouverte depuis le parc : gros plan sur le réverbère choisi.
  if (lamp) return <LampView {...lamp} ground={ground} lit={litProp} humeur={humeur} tall={tall} />;
  const path = tall ? "M250 -10 C200 60 300 120 220 180 C150 230 210 280 180 320" : "M230 -10 C200 40 290 80 220 130 C170 165 200 200 180 230";
  return (
    <svg viewBox={`0 0 360 ${h}`} className={styles.sceneSvg} role="img" aria-label={lit ? "Le réverbère est allumé" : "Le réverbère de la leçon clignote"}>
      <Defs />
      <rect width="360" height={h} fill={ground} />
      <path d={path} fill="none" stroke={O} strokeWidth="44" strokeLinecap="round" />
      <path d={path} fill="none" stroke={land.path} strokeWidth="38" strokeLinecap="round" />
      {!niveau && niveau !== 0 && <ellipse cx={tall ? 255 : 245} cy={tall ? 205 : 140} rx="80" ry="44" fill="url(#scene-pool)" className={lit ? undefined : styles.flicker} />}
      {!!niveau && (
        <g className={styles.candle}>
          <HaloEtoiles n={niveau === 4 ? "platine" : (niveau as 1 | 2 | 3)} x={halo.x} y={halo.y} s={1.25} />
        </g>
      )}
      <RoundTree x={tall ? 56 : 70} y={tall ? 92 : 100} s={1.1} crown={land.foliage} light={land.foliageLight} />
      <ConeTree x={330} y={tall ? 80 : 70} s={0.9} fill={land.foliageDark} />
      <Bush x={44} y={h - 34} s={1} fill={land.foliage} light={land.foliageLight} />
      <Bush x={352} y={h - 20} s={0.8} fill={land.foliage} light={land.foliageLight} />
      <g transform={`translate(${tall ? 268 : 282} ${tall ? 200 : 130}) scale(${tall ? 1.4 : 1.2})`}>
        <Lamp x={0} y={0} double={false} state={lit ? "on" : "next"} glass={reward?.glass} glowFill={niveau === 0 ? "none" : "url(#scene-glow)"} flickerClassName={styles.flicker} candleClassName={styles.candle} />
      </g>
      <g transform={`translate(${tall ? 118 : 130} ${tall ? 236 : 176}) scale(${tall ? 1.15 : 1})`}>
        <g className={styles.respire}>
          <GribouilleArt humeur={humeur} trait={1.6} />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Scènes des amis                                                     */
/* ------------------------------------------------------------------ */

function NoisetteBackdrop({ ground }: { ground: string }) {
  const land = landPalette(ground);
  return (
    <>
      <rect width="360" height="170" fill={ground} />
      <path d="M0 132 C90 118 220 150 360 120 L360 170 L0 170 Z" fill={land.path} stroke={O} strokeWidth="2.5" />
      <ConeTree x={42} y={74} s={0.8} fill={land.foliageDark} />
      <RoundTree x={324} y={84} s={0.85} crown={land.foliage} light={land.foliageLight} />
      {/* Boîtes (deux noisettes dans la première, une dans la seconde) */}
      {[
        { x: 166, nuts: [-7, 6] },
        { x: 210, nuts: [2] },
      ].map(({ x, nuts }) => (
        <g key={x} transform={`translate(${x} 152)`} stroke={O} strokeWidth="2" strokeLinejoin="round">
          {nuts.map((n) => (
            <ellipse key={n} cx={n} cy="-19" rx="4.2" ry="4.6" fill="#8f5a32" />
          ))}
          <rect x="-14" y="-17" width="28" height="18" rx="2.5" fill="#dfa06a" />
          <path d="M-14 -9 L14 -9" fill="none" stroke="#b47a48" strokeWidth="1.6" />
          <path d="M-5 -17 L-5 1 M5 -17 L5 1" fill="none" stroke="#b47a48" strokeWidth="1.6" />
        </g>
      ))}
      {/* Le tas de noisettes au pied de Noisette */}
      {[[112, 144], [106, 151], [118, 154], [100, 158]].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4.6" ry="5.2" fill="#8f5a32" stroke={O} strokeWidth="2" />
      ))}
    </>
  );
}

function PioBackdrop({ ground }: { ground: string }) {
  const land = landPalette(ground);
  return (
    <>
      <rect width="360" height="170" fill={ground} />
      <path d="M0 128 L360 128 L360 170 L0 170 Z" fill={mix(ground, "#ffffff", 0.55)} stroke={O} strokeWidth="2.5" />
      <RoundTree x={46} y={110} s={0.75} crown={land.foliage} light={land.foliageLight} />
      <RoundTree x={326} y={112} s={0.7} crown={land.foliage} light={land.foliageLight} />
      {/* Monument aux morts */}
      <g stroke={O} strokeWidth="2.5" strokeLinejoin="round">
        <rect x="140" y="132" width="70" height="10" rx="2" fill="#d9d6cf" />
        <rect x="150" y="116" width="50" height="17" rx="2" fill="#e8e5de" />
        <path d="M163 116 L168 30 L175 18 L182 30 L187 116 Z" fill="#efece6" />
        <path d="M175 40 L175 58 M169 46 L181 46" fill="none" strokeWidth="2" />
      </g>
      <text x="175" y="128" textAnchor="middle" fontSize="8" fontWeight="700" fill={O} fontFamily="var(--font-nunito), sans-serif">
        1939 – 1945
      </text>
    </>
  );
}

function FilBackdrop({ ground }: { ground: string }) {
  const land = landPalette(ground);
  return (
    <>
      <rect width="360" height="170" fill={ground} />
      <path d="M0 140 L360 140 L360 170 L0 170 Z" fill={land.shadow} />
      {/* Deux branches et le pont de fils */}
      <g stroke={O} strokeWidth="2.5" strokeLinejoin="round">
        <rect x="16" y="-4" width="16" height="150" fill="#8a5a3a" />
        <rect x="328" y="-4" width="16" height="150" fill="#8a5a3a" />
        <path d="M32 30 L62 24 L62 32 L32 38 Z" fill="#a06a42" />
        <path d="M328 30 L298 24 L298 32 L328 38 Z" fill="#a06a42" />
      </g>
      <g stroke="#ffffff" strokeWidth="2" opacity="0.85">
        <line x1="32" y1="50" x2="328" y2="50" />
        <line x1="32" y1="84" x2="328" y2="84" />
        <line x1="120" y1="50" x2="120" y2="84" />
        <line x1="210" y1="50" x2="210" y2="84" strokeDasharray="4 4" />
        <line x1="150" y1="50" x2="150" y2="84" strokeDasharray="4 4" />
      </g>
      <Bush x={70} y={146} s={0.8} fill={land.foliageDark} light={land.foliage} />
      <Bush x={292} y={146} s={0.7} fill={land.foliageDark} light={land.foliage} />
    </>
  );
}

function BrunoBackdrop({ ground }: { ground: string }) {
  const land = landPalette(ground);
  return (
    <>
      <rect width="360" height="170" fill="#9fd3ec" />
      <path d="M0 0 L170 0 C150 50 200 100 160 170 L0 170 Z" fill={ground} stroke={O} strokeWidth="2.5" />
      <path d="M250 40 q10 -4 20 0 M280 140 q10 -4 20 0 M228 120 q8 -3 16 0" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
      <RoundTree x={46} y={70} s={0.7} crown={land.foliage} light={land.foliageLight} />
      <Bush x={140} y={150} s={0.7} fill={land.foliage} light={land.foliageLight} />
      {/* Le radeau carré de côté x + 3 */}
      <g transform="translate(206 52)" stroke={O} strokeWidth="2.2">
        <rect x="0" y="0" width="64" height="64" fill="#f2dfbf" />
        <rect x="64" y="0" width="18" height="64" fill="#e07a45" />
        <rect x="0" y="64" width="64" height="18" fill="#e07a45" />
        <rect x="64" y="64" width="18" height="18" fill="#ffd84a" />
        <path d="M0 16 L64 16 M0 32 L64 32 M0 48 L64 48" fill="none" stroke="#c9a77c" strokeWidth="1.5" />
      </g>
    </>
  );
}

function RainetteBackdrop({ ground }: { ground: string }) {
  const land = landPalette(ground);
  return (
    <>
      <rect width="360" height="170" fill={ground} />
      <path d="M0 118 C80 100 260 104 360 120 L360 170 L0 170 Z" fill="#8ccbe8" stroke={O} strokeWidth="2.5" />
      <RoundTree x={40} y={92} s={0.75} crown={land.foliage} light={land.foliageLight} />
      <Bush x={326} y={108} s={0.8} fill={land.foliage} light={land.foliageLight} />
      <ellipse cx="92" cy="156" rx="46" ry="10" fill="#3f8a52" stroke={O} strokeWidth="2.2" />
      {[[178, 140, 1], [232, 152, 0.9], [208, 126, 0.75], [296, 140, 0.8]].map(([x, y, s]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 0 L22 -5 A24 9 0 1 0 23 3 Z" fill="#4fa05c" stroke={O} strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      ))}
    </>
  );
}

const BACKDROPS: Record<Ami, (p: { ground: string }) => React.ReactElement> = {
  noisette: NoisetteBackdrop,
  pio: PioBackdrop,
  fil: FilBackdrop,
  bruno: BrunoBackdrop,
  rainette: RainetteBackdrop,
};

// Position (pieds, échelle) du prof et de Gribouille dans chaque scène.
const PLACES: Record<Ami, { ami: [number, number, number]; gribouille: [number, number]; miroir: boolean }> = {
  noisette: { ami: [76, 157, 1.2], gribouille: [290, 158], miroir: true },
  pio: { ami: [84, 150, 1.05], gribouille: [282, 158], miroir: true },
  fil: { ami: [118, 120, 1.05], gribouille: [270, 160], miroir: true },
  // Le radeau occupe la droite : les deux sont sur la rive.
  bruno: { ami: [50, 152, 1.05], gribouille: [130, 156], miroir: false },
  // Gribouille reste au sec, au bord de la mare.
  rainette: { ami: [88, 154, 1.15], gribouille: [284, 122], miroir: true },
};

/** Scène d'un dialogue : le prof de la leçon et Gribouille, avec leurs étiquettes de nom. */
export function FriendScene({ ami, ground, humeur }: { ami: Ami; ground: string; humeur: Humeur }) {
  const Backdrop = BACKDROPS[ami];
  const { Art, nom } = AMIS[ami];
  const p = PLACES[ami];
  return (
    <div className={styles.scene}>
      <svg viewBox="0 0 360 170" className={styles.sceneSvg} role="img" aria-label={`${nom} et Gribouille`}>
        <Defs />
        <Backdrop ground={ground} />
        <g transform={`translate(${p.ami[0]} ${p.ami[1]}) scale(${p.ami[2]})`}>
          <Art humeur="contente" />
        </g>
        <g transform={`translate(${p.gribouille[0]} ${p.gribouille[1]}) scale(0.94)`}>
          <g className={styles.respire}>
            <GribouilleArt humeur={humeur} miroir={p.miroir} trait={1.8} />
          </g>
        </g>
      </svg>
      <span className={styles.nameTag} style={{ left: 10, bottom: 8 }}>
        {nom}
      </span>
      <span className={styles.nameTag} style={{ left: `${(p.gribouille[0] / 360) * 100}%`, bottom: 8, transform: "translateX(-50%)" }}>
        Gribouille
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Le prof en grand (monologue)                                        */
/* ------------------------------------------------------------------ */

export function ProfStage({ ami, ground, speaking }: { ami: Ami | null; ground: string; speaking: boolean }) {
  const land = landPalette(ground);
  const humeur = speaking ? "ravie" : "contente";
  const Art = ami && AMIS[ami].Art;
  return (
    <svg viewBox="0 0 360 170" className={styles.sceneSvg} role="img" aria-label={`${ami ? AMIS[ami].nom : "Gribouille"} fait le point`}>
      <Defs />
      <rect width="360" height="170" fill={ground} />
      <ConeTree x={46} y={110} s={0.75} fill={land.foliageDark} />
      <RoundTree x={312} y={100} s={0.75} crown={land.foliage} light={land.foliageLight} />
      <Bush x={40} y={162} s={0.9} fill={land.foliage} light={land.foliageLight} />
      {/* Fil pend à son fil : elle est un peu plus haut */}
      <g transform={`translate(170 ${ami === "fil" ? 138 : 158}) scale(1.6)`}>
        <g className={styles.respire}>{Art ? <Art humeur={humeur} /> : <GribouilleArt humeur={humeur} trait={1.4} />}</g>
      </g>
      <path d="M250 62 q10 18 0 36 M262 54 q14 26 0 52" fill="none" stroke={O} strokeWidth="3" strokeLinecap="round" opacity={speaking ? 1 : 0.55} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Nuit : résultat des examens                                         */
/* ------------------------------------------------------------------ */

export function NightScene({ glass, halo, platine = false, etoiles = 0, humeur, showGribouille = true }: { glass: string | null; halo: string | null; platine?: boolean; etoiles?: 0 | 1 | 2 | 3; humeur: Humeur; showGribouille?: boolean }) {
  const stars = [
    [30, 26], [92, 14], [150, 40], [226, 18], [290, 34], [334, 12], [60, 70], [318, 76],
  ];
  return (
    <svg viewBox="0 0 360 230" className={styles.sceneSvg} role="img" aria-label="Le grand réverbère, la nuit">
      <defs>
        <radialGradient id="night-halo">
          <stop offset="0" stopColor={halo ?? "#000"} stopOpacity={halo ? 0.95 : 0} />
          <stop offset="0.5" stopColor={halo ?? "#000"} stopOpacity={halo ? 0.4 : 0} />
          <stop offset="1" stopColor={halo ?? "#000"} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34465a" />
          <stop offset="1" stopColor="#4b5d6f" />
        </linearGradient>
      </defs>
      <rect width="360" height="230" fill="url(#night-sky)" />
      {stars.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#ffffff" opacity="0.8" />
      ))}
      <path d="M0 230 L0 200 C120 190 250 170 360 150 L360 230 Z" fill="#8a96a3" stroke={O} strokeWidth="2.5" />
      <circle cx="180" cy="86" r="110" fill="url(#night-halo)" />
      <RoundTree x={58} y={180} s={0.85} crown="#4b6b5e" light="#6f8f80" outline={O} />
      <ConeTree x={312} y={176} s={0.8} fill="#3e5a50" outline={O} />
      <Bush x={34} y={216} s={0.8} fill="#4b6b5e" light="#6f8f80" outline={O} />
      <Bush x={330} y={212} s={0.7} fill="#4b6b5e" light="#6f8f80" outline={O} />
      {/* Grand réverbère : deux lanternes */}
      <g transform="translate(180 214)" stroke="none">
        <path d="M-12 0 L12 0 L7 -14 L-7 -14 Z" fill="#2b2b3a" />
        <line x1="0" y1="-14" x2="0" y2="-150" stroke="#2b2b3a" strokeWidth="6" strokeLinecap="round" />
        <path d="M0 -140 C-8 -158 -30 -158 -36 -140 M0 -140 C8 -158 30 -158 36 -140" fill="none" stroke="#2b2b3a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-160" r="5" fill="#2b2b3a" />
        <Lantern x={-36} y={-142} s={2} state={glass ? "on" : "off"} glass={glass ?? undefined} candleClassName={styles.candle} />
        <Lantern x={36} y={-142} s={2} state={glass ? "on" : "off"} glass={glass ?? undefined} candleClassName={styles.candle} candleStyle={{ animationDelay: "-1.3s", animationDuration: "2.7s" }} />
      </g>
      {etoiles ? <HaloEtoiles n={etoiles} x={180} y={34} s={0.8} className={styles.twinkle} /> : null}
      {platine && <HaloEtoiles n="platine" x={180} y={34} s={0.7} className={styles.twinkle} />}
      {platine &&
        [[110, 60, 1.6], [250, 40, 1.3], [120, 120, 1], [268, 110, 1.1]].map(([x, y, s]) => (
          <path key={`${x}-${y}`} d="M0 -8 Q1.3 -1.3 8 0 Q1.3 1.3 0 8 Q-1.3 1.3 -8 0 Q-1.3 -1.3 0 -8Z" fill="#dce9ff" transform={`translate(${x} ${y}) scale(${s})`} className={styles.twinkle} />
        ))}
      {showGribouille && (
        <g transform="translate(276 212) scale(0.9)">
          <g className={styles.respire}>
            <GribouilleArt humeur={humeur} miroir trait={1.8} />
          </g>
        </g>
      )}
    </svg>
  );
}
