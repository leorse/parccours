"use client";

import styles from "../lesson.module.css";
import { Rich } from "../ui";

type Etat = "ok" | "ko" | undefined;

/** Case à nombre (clavier numérique du système). */
export function ChampNombre({ value, onChange, label, exposant, etat, fige, onEnter }: { value: string; onChange: (v: string) => void; label: string; exposant?: boolean; etat?: Etat; fige?: boolean; onEnter?: () => void }) {
  return (
    <input
      className={`${styles.typeInput} ${styles.numInput} ${exposant ? styles.numExp : ""}`}
      value={value}
      onChange={(ev) => onChange(ev.target.value.replace(/[^\d\s]/g, "").slice(0, 9))}
      onKeyDown={(ev) => ev.key === "Enter" && onEnter?.()}
      readOnly={fige}
      data-state={etat}
      inputMode="numeric"
      autoComplete="off"
      enterKeyHint="done"
      aria-label={label}
    />
  );
}

/** « avant ▢ après », la case pouvant être en position d'exposant. */
export function PhraseNombre({ phrase, exposant, ...champ }: { phrase: [string, string]; exposant?: boolean; value: string; onChange: (v: string) => void; etat?: Etat; fige?: boolean; onEnter?: () => void }) {
  return (
    <div className={styles.phrase}>
      <Rich text={phrase[0]} />
      <ChampNombre {...champ} exposant={exposant} label={exposant ? "L'exposant manquant" : "Le nombre manquant"} />
      <Rich text={phrase[1]} />
    </div>
  );
}

/** « base ^ exposant = résultat » : valeur = [base, exposant, résultat]. */
export function ChampsPuissance({ value, onChange, unite, etats, fige }: { value: string[]; onChange: (v: string[]) => void; unite: string; etats?: Etat[]; fige?: boolean }) {
  const set = (i: number) => (v: string) => onChange([0, 1, 2].map((k) => (k === i ? v : value[k] ?? "")));
  return (
    <div className={styles.phrase}>
      <ChampNombre value={value[0] ?? ""} onChange={set(0)} label="La base" etat={etats?.[0]} fige={fige} />
      <ChampNombre value={value[1] ?? ""} onChange={set(1)} label="L'exposant" exposant etat={etats?.[1]} fige={fige} />
      <div>
        = <ChampNombre value={value[2] ?? ""} onChange={set(2)} label="Le résultat" etat={etats?.[2]} fige={fige} /> {unite}
      </div>
    </div>
  );
}
