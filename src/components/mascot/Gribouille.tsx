import type { Humeur } from "../lesson/types";

// Gribouille, le cochon d'Inde au sac à dos, d'après documentations/accueil.jpg.
// Les tracés sont relevés sur l'image agrandie (repère 1200 × 1440, sol en y = 1350),
// puis ramenés dans un repère local : pieds en (0, 0), 100 de haut, environ 84 de large.
// Composants purs (sans hooks) : les animations viennent des classes CSS de l'appelant.

const OUTLINE = "#4f2118";
const FUR = "#d5843a";
const WHITE = "#ffffff";
const PINK = "#f5a899";
const EAR = "#cf7764";
const BLUE = "#2b5577";
const TEAL = "#38869c";
const TEAL_LIGHT = "#72bfc7";

const SCALE = 100 / 1310;

function Bouche({ humeur }: { humeur: Humeur }) {
  const line = { fill: "none", stroke: OUTLINE };
  switch (humeur) {
    case "pensive":
      return <path d="M655 520 L654 566 M600 596 C630 578 676 578 708 588" {...line} />;
    case "oups":
      return (
        <>
          <path d="M655 520 L654 560" {...line} />
          <ellipse cx="650" cy="612" rx="30" ry="38" fill="#5b241c" />
        </>
      );
    case "calme":
      return <path d="M655 520 C656 550 655 566 648 576 M582 582 C602 600 632 596 648 576 C668 596 698 596 714 578" {...line} />;
    default:
      return (
        <>
          <path d="M582 598 C596 640 610 668 640 668 C676 668 696 640 703 598 C680 603 660 596 648 580 C630 600 604 605 582 598 Z" fill="#5b241c" />
          <path d="M602 632 C618 618 658 618 672 636 C660 662 618 662 602 632 Z" fill="#f0705a" stroke="none" />
          <path d="M655 520 C656 550 655 570 648 580 M539 563 C560 612 622 610 648 580 C680 610 735 605 746 556" {...line} />
        </>
      );
  }
}

function Yeux({ humeur }: { humeur: Humeur }) {
  if (humeur === "ravie") return <path d="M432 372 C446 322 498 322 512 372 M731 354 C745 304 797 304 811 354" fill="none" stroke={OUTLINE} />;
  if (humeur === "calme") return <path d="M434 352 C450 388 494 388 510 352 M733 334 C749 370 793 370 809 334" fill="none" stroke={OUTLINE} />;
  // Pensive : le regard part vers le haut.
  const dy = humeur === "pensive" ? -12 : 0;
  return (
    <>
      <g stroke="none">
        <ellipse cx="472" cy="361" rx="37" ry="50" fill={OUTLINE} transform="rotate(6 472 361)" />
        <ellipse cx="771" cy="341" rx="37" ry="50" fill={OUTLINE} transform="rotate(-8 771 341)" />
        <ellipse cx="480" cy={342 + dy} rx="13" ry="16" fill={WHITE} />
        <ellipse cx="767" cy={323 + dy} rx="13" ry="16" fill={WHITE} />
      </g>
      {humeur === "pensive" && <path d="M424 292 C446 268 482 262 506 272 M742 262 C764 244 796 244 816 262" fill="none" stroke={OUTLINE} />}
      {humeur === "oups" && <path d="M424 294 C446 282 474 266 496 246 M748 236 C768 250 794 262 818 266" fill="none" stroke={OUTLINE} />}
    </>
  );
}

/** Bretelle gauche et le bras qui la tient (en miroir pour le côté droit). */
function BrasSac({ trait }: { trait: number }) {
  return (
    <>
      <path d="M300 672 C410 690 452 790 444 866 C430 950 350 1010 250 1012" fill="none" strokeWidth={42 + 14 * trait} />
      <path d="M300 672 C410 690 452 790 444 866 C430 950 350 1010 250 1012" fill="none" stroke={BLUE} strokeWidth={42 - 14 * trait} />
      <path d="M330 690 L420 730 L440 830 L380 840 Z" fill={BLUE} stroke="none" />
      <path d="M275 692 C334 684 390 756 393 818 L468 890 C430 900 408 906 386 920 C336 956 252 960 224 900 C196 836 222 746 275 692 Z" fill={FUR} />
      <path d="M394 822 C420 802 466 804 474 826 C486 840 486 884 472 898 C450 908 414 908 402 900 C382 880 384 842 394 822 Z" fill={PINK} />
      <path d="M310 824 C340 817 368 817 394 820 M454 834 L474 844 M456 864 L476 876" fill="none" strokeWidth={11 * trait} />
    </>
  );
}

type Props = {
  humeur?: Humeur;
  /** Tournée vers la gauche. */
  miroir?: boolean;
  /** Épaisseur du contour : 1 en grand (accueil), environ 1,8 dans les petites scènes. */
  trait?: number;
  ombre?: boolean;
  /** Un bras levé pour montrer (accueil). Sinon, les deux mains tiennent les bretelles. */
  montre?: boolean;
  /** Animation du bras qui montre (pivot à l'épaule, en 890 740). */
  brasClassName?: string;
};

/** Gribouille en pied. */
export function GribouilleArt({ humeur = "contente", miroir = false, trait = 1, ombre = true, montre = false, brasClassName }: Props) {
  return (
    <g transform={`scale(${miroir ? -SCALE : SCALE} ${SCALE}) translate(-585 -1350)`} stroke={OUTLINE} strokeWidth={14 * trait} strokeLinecap="round" strokeLinejoin="round">
      {ombre && <ellipse cx="590" cy="1343" rx="428" ry="70" fill="#0b0820" opacity="0.3" stroke="none" />}

      {/* Sac à dos, derrière le corps */}
      <path d="M262 586 C180 594 128 648 104 742 C102 762 116 764 124 758 L95 1030 C118 1096 176 1112 262 1120 L330 900 L330 640 Z" fill={BLUE} />
      <path d="M150 676 C164 634 214 622 262 654 L282 690 Z" fill="#5b2a22" stroke="none" />
      <path d="M100 834 C54 850 42 916 44 964 C46 1012 62 1032 92 1038 Z" fill={TEAL_LIGHT} />
      <path d="M172 670 L290 684 L240 890 L102 866 C112 794 134 710 172 670 Z" fill={TEAL_LIGHT} />
      <path d="M102 866 C126 882 170 892 216 892 C212 940 206 988 194 1024 C168 1044 112 1026 92 1008 C86 960 92 908 102 866 Z" fill={TEAL} />

      {/* Bras qui montre */}
      {montre && (
        <g className={brasClassName}>
          <path d="M872 676 C930 650 990 620 1044 592 L1078 668 C1040 740 980 798 920 836 Z" fill={FUR} />
          <path d="M1044 596 C1018 620 1022 660 1062 676 C1092 684 1122 660 1124 624 C1122 602 1108 592 1092 590 Z" fill={PINK} />
          <path d="M1046 594 C1066 560 1096 532 1114 532 C1136 538 1120 568 1090 598 Z" fill={PINK} />
          <path d="M1046 597 C1076 588 1102 600 1096 618 C1090 632 1074 630 1058 630 M1080 632 C1080 646 1094 652 1106 646" fill="none" strokeWidth={11 * trait} />
        </g>
      )}

      {/* Pieds */}
      <path d="M335 1288 C290 1300 270 1330 288 1356 C326 1376 408 1362 456 1312 Z" fill={PINK} />
      <path d="M736 1318 C770 1342 850 1354 888 1350 C936 1342 932 1308 900 1290 C880 1276 850 1272 840 1274 Z" fill={PINK} />
      <path d="M302 1352 C304 1336 312 1326 324 1320 M340 1360 C342 1344 350 1334 362 1328 M848 1316 C864 1320 874 1328 880 1340 M884 1304 C900 1310 910 1318 916 1328" fill="none" strokeWidth={11 * trait} />

      {/* Corps, ventre blanc, puis contour */}
      <path d={CORPS} fill={FUR} stroke="none" />
      <path d="M262 900 L290 1040 C380 1130 500 1160 610 1160 C760 1156 860 1094 913 1002 C898 880 868 780 838 690 L440 690 L300 760 Z" fill={WHITE} stroke="none" />
      <path d="M838 700 C880 762 900 850 911 930 C940 830 920 730 884 672 Z" fill={BLUE} />
      <path d="M876 772 L906 758 C920 812 918 856 911 896 C902 850 892 810 876 772 Z" fill={TEAL} stroke="none" />
      <path d={CORPS} fill="none" />

      {/* Bretelles et bras qui les tiennent */}
      <BrasSac trait={trait} />
      {!montre && (
        <g transform="translate(1154 0) scale(-1 1)">
          <BrasSac trait={trait} />
        </g>
      )}

      <TeteGribouille humeur={humeur} trait={trait} />
      {humeur === "pensive" && (
        <text x={miroir ? -1060 : 1060} y="330" transform={miroir ? "scale(-1 1)" : undefined} textAnchor="middle" fontSize="330" fontWeight="800" fill="#ffd84a" stroke={OUTLINE} strokeWidth={26} paintOrder="stroke" fontFamily="var(--font-fredoka), sans-serif">
          ?
        </text>
      )}
    </g>
  );
}

const CORPS = "M300 740 C262 850 236 960 236 1060 C230 1190 280 1306 440 1310 C500 1314 560 1298 610 1298 C670 1298 730 1316 790 1300 C896 1266 926 1150 918 1040 C906 900 876 790 838 696";
const TETE =
  "M440 730 C370 710 300 684 265 622 C234 570 230 500 250 440 C264 402 284 380 300 330 C310 290 322 268 345 243 L400 175 C430 150 476 130 517 125 C546 92 590 50 623 50 C640 64 614 90 607 105 C640 80 690 74 695 92 C690 112 668 124 658 138 C664 130 672 127 684 128 C760 142 830 190 870 270 C884 300 892 330 920 365 C964 420 984 488 966 544 C946 620 890 690 815 717";

/** La tête seule, dans le repère de l'image. */
function TeteGribouille({ humeur, trait }: { humeur: Humeur; trait: number }) {
  return (
    <g>
      {/* Oreilles */}
      <path d="M412 172 C360 116 304 98 264 130 C222 166 216 232 244 268 C262 286 286 294 306 292 L400 300 Z" fill={FUR} />
      <path d="M272 148 C230 160 224 230 250 265 C264 284 288 291 306 291 C314 266 330 254 345 243 L372 214 C350 168 318 138 272 148 Z" fill={EAR} />
      <path d="M758 154 C788 100 820 80 858 88 C900 104 914 150 902 190 C892 216 872 236 855 246 L780 260 Z" fill={FUR} />
      <path d="M802 178 C804 130 840 98 872 112 C902 132 906 170 894 196 C886 216 870 234 856 244 Z" fill={EAR} />
      {/* Tête, masque blanc et ombre du menton */}
      <path d={TETE} fill={FUR} stroke="none" />
      <path d="M284 646 C270 580 278 522 330 485 C380 450 440 456 490 440 C544 420 558 380 561 300 C563 230 582 192 612 192 C650 192 672 232 690 290 C706 350 726 420 800 425 C850 427 910 414 968 512 C972 580 920 680 815 717 C720 742 540 742 440 730 C370 710 316 684 284 646 Z" fill={WHITE} stroke="none" />
      <path d="M537 742 C600 755 680 752 732 735 C694 804 584 804 537 742 Z" fill="#e5cbbb" stroke="none" />
      <path d={TETE} fill="none" />
      {/* Touffe de poils devant l'oreille */}
      <path d="M392 200 L362 218 C350 223 331 216 328 232 L345 243 L380 256 Z" fill={FUR} stroke="none" />
      <path d="M356 204 L362 218 C350 223 331 216 328 232 L345 243" fill="none" />
      <Yeux humeur={humeur} />
      {/* Nez */}
      <path d="M581 466 C584 440 620 434 650 434 C690 434 713 442 713 466 C710 500 680 520 652 520 C620 520 584 500 581 466 Z" fill={PINK} stroke="none" />
      <path d="M607 487 L628 500 M691 480 L675 498" fill="none" strokeWidth={11 * trait} />
      <Bouche humeur={humeur} />
    </g>
  );
}

/** La tête de Gribouille dans une pastille ronde (fil de discussion, bulles). */
export function GribouilleAvatar({ size = 40, humeur = "contente", className }: { size?: number; humeur?: Humeur; className?: string }) {
  return (
    <svg viewBox="-32 -32 64 64" width={size} height={size} className={className} aria-hidden="true" style={{ flex: "none" }}>
      <clipPath id="av-gribouille">
        <circle r="30" />
      </clipPath>
      <circle r="30" fill="#e3d8f6" />
      <g clipPath="url(#av-gribouille)">
        <g transform="scale(0.068) translate(-605 -410)" stroke={OUTLINE} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round">
          <path d="M300 690 L250 1100 L950 1100 L860 690 Z" fill={WHITE} />
          <TeteGribouille humeur={humeur} trait={1.8} />
        </g>
      </g>
      <circle r="30" fill="none" stroke="#14102a" strokeWidth="3.4" />
    </svg>
  );
}
