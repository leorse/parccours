"use client";

import { Fragment } from "react";
import styles from "../lesson.module.css";
import { ProfDit } from "../prof";
import { useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { AnswerBanner, Button, Footer, Rich, plain } from "../ui";
import { useChallenge } from "./challenge";
import { ChallengeTag } from "./Qcm";

type TrousEtape = Extract<Etape, { k: "trous" }>;

// Phrase à trous avec banque de mots : on touche un mot pour le placer dans le prochain trou,
// on touche un trou pour le vider (le « glisser-déposer » de Duolingo, plus fiable au doigt).
export function Trous({ e }: { e: TrousEtape }) {
  const { next } = useStep();
  const [placed, setPlaced] = useStepState<(number | null)[]>("placed", () => e.attendus.map(() => null));
  const [marks, setMarks] = useStepState<(boolean | null)[]>("marks", () => e.attendus.map(() => null));
  const { verdict, solved, verify, retry, lueurs } = useChallenge();
  const locked = solved || verdict === "ko";

  function place(w: number) {
    const i = placed.indexOf(null);
    if (i < 0 || locked) return;
    setPlaced(placed.map((p, k) => (k === i ? w : p)));
  }

  function clear(i: number) {
    if (locked) return;
    setPlaced(placed.map((p, k) => (k === i ? null : p)));
  }

  function check() {
    const res = placed.map((p, i) => p !== null && e.mots[p] === e.attendus[i]);
    setMarks(res);
    verify(res.every(Boolean));
  }

  return (
    <>
      <div className={styles.body}>
        <ChallengeTag label={e.tag} />
        <h2 className={styles.title}>
          <Rich text={e.titre} />
        </h2>
        {e.bulle && (
          <ProfDit humeur="pensive">
            <Rich text={e.bulle} />
          </ProfDit>
        )}
        <div className={styles.card}>
          {e.contexte && (
            <div className={styles.context}>
              <Rich text={e.contexte} />
            </div>
          )}
          <div className={styles.phrase} style={{ fontSize: 19 }}>
            {e.phrase.map((seg, i) => (
              <Fragment key={i}>
                <Rich text={seg} />
                {i < e.attendus.length && (
                  <button
                    type="button"
                    className={`${styles.hole} ${e.exposants?.includes(i) ? styles.holeExp : ""}`}
                    data-filled={placed[i] !== null}
                    data-state={verdict && marks[i] !== null ? (marks[i] ? "ok" : "ko") : undefined}
                    onClick={() => clear(i)}
                    aria-label={placed[i] !== null ? `Trou ${i + 1} : ${e.mots[placed[i]!]}, toucher pour vider` : `Trou ${i + 1}, vide`}
                  >
                    {placed[i] !== null ? <Rich text={e.mots[placed[i]!]} /> : "…"}
                  </button>
                )}
              </Fragment>
            ))}
          </div>
        </div>
        <div className={styles.sectionLabel}>Touche un mot pour le placer</div>
        <div className={styles.bank}>
          {e.mots.map((m, w) => (
            <button key={w} type="button" className={styles.word} disabled={placed.includes(w)} aria-disabled={locked} onClick={() => place(w)} aria-label={plain(m)}>
              <Rich text={m} />
            </button>
          ))}
        </div>
      </div>
      {verdict ? (
        <AnswerBanner
          ok={verdict === "ok"}
          lueurs={lueurs}
          texte={verdict === "ok" ? e.explication : placed.map((p, i) => (p !== null && !marks[i] ? e.pieges?.[e.mots[p]] : undefined)).find(Boolean) ?? e.indice ?? "Relis la phrase en entier : le sens doit être juste dans les deux trous."}
          onAction={
            verdict === "ok"
              ? next
              : () => {
                  retry();
                  setPlaced(placed.map((p, i) => (marks[i] ? p : null)));
                  setMarks(e.attendus.map(() => null));
                }
          }
        />
      ) : (
        <Footer>
          <Button disabled={placed.includes(null)} onClick={check}>
            Vérifier
          </Button>
        </Footer>
      )}
    </>
  );
}
