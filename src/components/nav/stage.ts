// Zone d'affichage des écrans, sous la barre de navigation (cf. NavBar.module.css).

/** Hauteur de la barre en pixels (0 si elle n'est pas affichée). */
export function barHeight(): number {
  if (typeof document === "undefined") return 0;
  const stage = document.querySelector<HTMLElement>("[data-stage]");
  return stage ? stage.getBoundingClientRect().top : 0;
}

/** Dimensions de la zone des écrans. */
export function stageSize(): { w: number; h: number } {
  return { w: window.innerWidth, h: window.innerHeight - barHeight() };
}
