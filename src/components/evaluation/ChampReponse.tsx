"use client";

import { Fragment } from "react";
import { IllustrationView } from "../lesson/illustrations";
import styles from "../lesson/lesson.module.css";
import { useProf } from "../lesson/prof";
import { ChampsPuissance, PhraseNombre } from "../lesson/steps/champs";
import type { Etape } from "../lesson/types";
import { Rich } from "../lesson/ui";

// Une question d'évaluation : on répond sans aucune correction ni indice.
export function ChampReponse({ e, value, onChange }: { e: Etape; value: string[]; onChange: (v: string[]) => void }) {
  const { nom } = useProf();
  switch (e.k) {
    case "qcm":
      return (
        <>
          <Titre text={e.enonce} />
          {(e.contexte || e.phrase) && (
            <div className={`${styles.card} ${styles.phrase}`}>
              <Rich text={[e.contexte, e.phrase].filter(Boolean).join(" — ")} />
            </div>
          )}
          <div className={e.grille ? styles.grid : styles.options} role="group" aria-label="Réponses">
            {e.options.map((o, i) => (
              <button key={i} type="button" className={e.grille ? `${styles.tile} ${styles.tileSmall}` : styles.option} aria-pressed={value[0] === String(i)} onClick={() => onChange([String(i)])}>
                {!e.grille && <span className={styles.letter}>{"ABCD"[i]}</span>}
                <span>
                  <Rich text={o.texte} />
                </span>
              </button>
            ))}
          </div>
        </>
      );
    case "nombre":
      return (
        <>
          <Titre text={e.titre} />
          <div className={styles.card}>
            <PhraseNombre phrase={e.phrase} exposant={e.exposant} value={value[0] ?? ""} onChange={(v) => onChange([v])} />
          </div>
        </>
      );
    case "trous": {
      const place = e.attendus.map((_, i) => value[i] ?? "");
      return (
        <>
          <Titre text={e.titre} />
          <div className={styles.card}>
            <div className={styles.phrase} style={{ fontSize: 19 }}>
              {e.phrase.map((seg, i) => (
                <Fragment key={i}>
                  <Rich text={seg} />
                  {i < e.attendus.length && (
                    <button
                      type="button"
                      className={`${styles.hole} ${e.exposants?.includes(i) ? styles.holeExp : ""}`}
                      data-filled={!!place[i]}
                      onClick={() => onChange(place.map((m, k) => (k === i ? "" : m)))}
                      aria-label={place[i] ? `Trou ${i + 1} : ${place[i]}, toucher pour vider` : `Trou ${i + 1}, vide`}
                    >
                      {place[i] || "…"}
                    </button>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
          <div className={styles.sectionLabel}>Touche un mot pour le placer</div>
          <div className={styles.bank}>
            {e.mots.map((m) => (
              <button
                key={m}
                type="button"
                className={styles.word}
                disabled={place.includes(m)}
                onClick={() => {
                  const i = place.indexOf("");
                  if (i >= 0) onChange(place.map((x, k) => (k === i ? m : x)));
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </>
      );
    }
    case "ordre":
      return (
        <>
          <Titre text={e.titre} />
          <div className={styles.options}>
            {e.ordre.map((_, i) => {
              const it = e.items.find((x) => x.id === value[i]);
              return (
                <button key={i} type="button" className={styles.slot} data-filled={!!it} onClick={() => onChange(value.filter((_, k) => k !== i))} aria-label={`Case ${i + 1}`}>
                  <span className={styles.num}>{i + 1}</span>
                  <span>{it ? <Rich text={it.texte} /> : e.invite}</span>
                </button>
              );
            })}
          </div>
          <div className={styles.grid}>
            {e.items
              .filter((it) => !value.includes(it.id))
              .map((it) => (
                <button key={it.id} type="button" className={styles.option} onClick={() => onChange([...value, it.id])}>
                  <span>
                    <Rich text={it.texte} />
                  </span>
                </button>
              ))}
          </div>
        </>
      );
    case "probleme":
      return (
        <>
          <Titre text={e.titre} />
          <div className={styles.card}>
            <Rich text={e.enonce} />
          </div>
          {e.dessin.k === "cube" && <IllustrationView ill={e.dessin} />}
          <div className={styles.card}>
            <div className={styles.context}>Écris la puissance, puis calcule-la</div>
            <ChampsPuissance value={value} onChange={onChange} unite={e.unite} />
          </div>
        </>
      );
    case "ouverte":
      return (
        <>
          <Titre text={e.question} />
          <label className={`${styles.card} ${styles.answerBox}`}>
            <span className={styles.sectionLabel}>Ta réponse</span>
            <textarea value={value[0] ?? ""} maxLength={200} onChange={(ev) => onChange([ev.target.value])} aria-label="Ta réponse" />
            <span className={styles.muted}>{value[0]?.length ?? 0} / 200</span>
          </label>
          <p className={styles.disclaimer}>Réponse analysée par {nom} (IA) quand tu rends le devoir. Elle peut se tromper.</p>
        </>
      );
    default:
      return null;
  }
}

function Titre({ text }: { text: string }) {
  return (
    <h2 className={styles.title}>
      <Rich text={text} />
    </h2>
  );
}
