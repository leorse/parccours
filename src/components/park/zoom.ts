import { barHeight } from "../nav/stage";

// Cadrage commun au gros plan d'un réverbère (miniature d'une leçon) et au zoom du parc :
// à la fin du zoom, le parc se superpose exactement à la miniature.

/** Largeur du cadre, en unités du parc (le parc entier en fait 400). */
export const CROP_W = 220;

/** Centre du cadre autour d'un réverbère. */
export function cropOf(lamp: { x: number; y: number; pathCx: number }) {
  return { x: (lamp.x + lamp.pathCx) / 2, y: lamp.y - 38 };
}

// Place de la miniature sur l'écran d'ouverture (cf. lesson.module.css) :
// colonne de 480 au plus, en-tête de 60, marges de 18, bordure de 2,5 ; format 360 × 300.
// L'écran de leçon commence sous la barre de navigation.
function miniature() {
  const column = Math.min(window.innerWidth, 480);
  const width = column - 41;
  return { x: window.innerWidth / 2, y: barHeight() + 68.5 + (width * 300) / 360 / 2, width };
}

/** Transformation CSS (origine en haut à gauche de `scroller`) qui amène le cadre sur la miniature. */
export function zoomTransform(scroller: HTMLElement, content: Element, center: { x: number; y: number }) {
  const box = scroller.getBoundingClientRect();
  const view = content.getBoundingClientRect();
  const unit = view.width / 400;
  const target = miniature();
  const k = target.width / CROP_W / unit;
  const px = view.left - box.left + center.x * unit;
  const py = view.top - box.top + center.y * unit;
  return `translate(${target.x - box.left - k * px}px, ${target.y - box.top - k * py}px) scale(${k})`;
}
