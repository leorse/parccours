import { mix } from "../space/color";

// Jetons visuels des écrans de leçon (cf. docs/PARCCOURS-LECONS-SPEC.md § 3.2).
export const T = {
  outline: "#14102a",
  ink: "#1d2a4a",
  inkSoft: "#5b6478",
  cream: "#fbf6ea",
  line: "#ebe3cf",
  yellow: "#ffd84a",
  glass: "#fff1a8",
  glow: "#fff3b0",
  bubble: "#fff6c8",
  okText: "#2c6b55",
  okBg: "#d7efe6",
  okBtn: "#2c6b55",
  koBorder: "#b4541a",
  koText: "#a2481a",
  koBg: "#fde3cf",
  koBtn: "#b4541a",
  sobreBg: "#eef1f5",
  sobreInk: "#4a5a73",
  sobreLine: "#d5dbe4",
  post: "#2b2b3a",
} as const;

// Bouton principal : la couleur de l'île assombrie, contraste ≥ 4,5:1 avec le blanc.
export function primary(ground: string) {
  return mix(ground, "#000000", 0.45);
}

// Fond clair d'une option choisie : une touche de la couleur de l'île.
export function selected(ground: string) {
  return mix(ground, "#ffffff", 0.72);
}

// Variables CSS d'un écran de leçon, posées sur la racine.
export function lessonVars(ground: string, sobre = false): Record<string, string> {
  return {
    "--ground": ground,
    "--primary": sobre ? T.sobreInk : primary(ground),
    "--selected": sobre ? "#dfe5ee" : selected(ground),
    "--screen": sobre ? T.sobreBg : T.cream,
    "--ink": sobre ? T.sobreInk : T.ink,
  };
}
