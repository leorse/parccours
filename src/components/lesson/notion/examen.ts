import { examen, g } from "./fabrique";
import type { Notion } from "./types";

// MATH · 3ème · Calculs numériques · examen du bloc A, « Comprendre les puissances » (N1 à N8).
// Spec : docs/cours/3eme/maths/calculs-numeriques/EXAMEN-puissances.md
// Contenu provisoire, à faire relire par un enseignant.

export const EXAMEN_PUISSANCES: Notion = {
  id: "Examen",
  titre: "L'examen des puissances",
  ami: "rainette",
  reverberes: [
    examen("Vingt questions sur tout ce que tu as appris. Prends ton temps, tu peux t'arrêter et revenir.", [
      g("G7", "nombre"),
      g("G2", "trous"),
      g("N2-G2", "qcm"),
      g("N2-G3", "nombre"),
      g("N3-G3", "nombre"),
      g("N3-G1", "qcm"),
      g("N4-G2", "qcm"),
      g("N4-G4", "nombre"),
      g("N5-G1", "nombre"),
      g("N5-G10", "nombre"),
      g("N6-G1", "nombre"),
      g("N6-G3", "qcm"),
      g("N7-G1", "nombre"),
      g("N7-G9", "qcm"),
      g("N8-G1", "nombre"),
      g(["N8-G9", "N8-G10"], "qcm"),
      g(["P1", "P2", "P3", "P4"], "probleme"),
      g("EX-G1", "nombre"),
      g("EX-G2", "nombre"),
      g(["N5-G2", "N7-G2", "N8-G2"], "ouverte"),
    ]),
  ],
};
