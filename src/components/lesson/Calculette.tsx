"use client";

import { createContext, useState } from "react";
import styles from "./lesson.module.css";
import { Icons } from "./ui";

// Calculette simple, faite de boutons uniquement : aucun champ, donc jamais de clavier système.

/** Vrai quand la question affichée demande du calcul : le pied d'écran propose alors la calculette. */
export const CalculetteContext = createContext(false);

/** Question de maths avec des nombres (`textes` : énoncé, contexte, phrase…). */
export function avecCalcul(...textes: unknown[]) {
  return /\d/.test(JSON.stringify(textes));
}

const TOUCHES = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "=", "+"];
const NOMS: Record<string, string> = { "÷": "divisé par", "×": "fois", "−": "moins", "+": "plus", ",": "virgule", "=": "égale" };
const estOp = (c: string) => "÷×−+".includes(c);

/** Calcule « 12+3×4 » en respectant les priorités ; null si impossible (division par zéro). */
function calculer(expr: string): number | null {
  const mots = expr.replace(/[÷×−+]$/, "").match(/^−?[\d,]+|[÷×−+]|[\d,]+/g);
  if (!mots) return null;
  const nombre = (m: string) => Number(m.replace("−", "-").replace(",", "."));
  const termes = [nombre(mots[0])];
  for (let i = 1; i < mots.length; i += 2) {
    const n = nombre(mots[i + 1]);
    if (mots[i] === "×") termes[termes.length - 1] *= n;
    else if (mots[i] === "÷") termes[termes.length - 1] /= n;
    else termes.push(mots[i] === "−" ? -n : n);
  }
  const total = termes.reduce((a, b) => a + b, 0);
  return Number.isFinite(total) ? total : null;
}

const ecrire = (n: number) => String(Number(n.toPrecision(12))).replace("-", "−").replace(".", ",");

export function Calculette() {
  const [expr, setExpr] = useState("");
  /** Vrai juste après « = » : un chiffre recommence un calcul, un opérateur continue. */
  const [fini, setFini] = useState(false);

  function taper(t: string) {
    if (t === "=") {
      if (!expr) return;
      const r = calculer(expr);
      setExpr(r === null ? "" : ecrire(r));
      setFini(true);
      return;
    }
    // Un très grand ou très petit résultat (notation « e ») ne se prolonge pas.
    const base = fini && (!estOp(t) || expr.includes("e")) ? "" : expr;
    setFini(false);
    const dernier = base.match(/[\d,]*$/)![0];
    if (estOp(t)) {
      if (!base) setExpr(t === "−" ? t : "");
      else if (base !== "−") setExpr((estOp(base.slice(-1)) ? base.slice(0, -1) : base) + t);
    } else if (t === ",") {
      if (!dernier.includes(",")) setExpr(base + (dernier ? "," : "0,"));
    } else setExpr(base + t);
  }

  return (
    <div className={styles.calculette} role="group" aria-label="Calculette">
      <div className={styles.calcScreen}>
        <output aria-live="polite">{expr || "0"}</output>
      </div>
      <div className={styles.calcKeys}>
        <button type="button" className={`${styles.key} ${styles.keyAlt} ${styles.keyWide}`} onClick={() => setExpr("")}>
          Effacer
        </button>
        <button type="button" className={`${styles.key} ${styles.keyAlt} ${styles.keyWide}`} onClick={() => setExpr(fini ? "" : expr.slice(0, -1))} aria-label="Effacer le caractère">
          {Icons.backspace}
        </button>
        {TOUCHES.map((t) => (
          <button key={t} type="button" className={`${styles.key} ${/\d|,/.test(t) ? "" : styles.keyAlt}`} onClick={() => taper(t)} aria-label={NOMS[t] ?? t}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
