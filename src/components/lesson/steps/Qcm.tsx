"use client";

import styles from "../lesson.module.css";
import { GeoFigure } from "../illustrations";
import { useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { AnswerBanner, Button, Footer, Rich, Tag } from "../ui";
import { useChallenge } from "./challenge";

type QcmEtape = Extract<Etape, { k: "qcm" }>;

export function ChallengeTag({ label }: { label?: string }) {
  const { sobre, defi } = useStep();
  if (sobre) return <Tag icon="candle">Moment de mémoire</Tag>;
  return <Tag icon="bolt">{label ?? (defi ? `Défi ${defi}` : "Défi")}</Tag>;
}

/** Phrase avec un trou « ___ » rempli en direct par le choix. */
function Phrase({ phrase, fill }: { phrase: string; fill?: string }) {
  const [a, b] = phrase.split("___");
  return (
    <>
      <Rich text={a} />
      <span className={styles.blank}>{fill ? <Rich text={fill} /> : "…"}</span>
      <Rich text={b} />
    </>
  );
}

export function Qcm({ e }: { e: QcmEtape }) {
  const { next, sobre } = useStep();
  const [choice, setChoice] = useStepState<number | null>("choice", null);
  const { verdict, solved, verify, retry, lueurs } = useChallenge();
  const wrong = verdict === "ko" && choice !== null ? e.options[choice] : null;

  function stateClass(i: number) {
    if (choice !== i || !verdict) return "";
    return verdict === "ok" ? styles.optionOk : styles.optionKo;
  }

  return (
    <>
      <div className={styles.body}>
        <ChallengeTag label={e.tag} />
        <h2 className={styles.title}>
          <Rich text={e.enonce} />
        </h2>
        {e.figure && <GeoFigure kind={e.figure} />}
        {(e.phrase || e.contexte) && (
          <div className={styles.card}>
            {e.contexte && (
              <div className={styles.context}>
                <Rich text={e.contexte} />
              </div>
            )}
            {e.phrase && (
              <div className={styles.phrase} style={sobre ? undefined : { fontSize: e.phrase.length > 50 ? 18 : 21 }}>
                <Phrase phrase={e.phrase} fill={choice !== null ? e.options[choice].texte : undefined} />
              </div>
            )}
          </div>
        )}
        <div className={e.grille ? styles.grid : styles.options} role="group" aria-label="Réponses">
          {e.options.map((o, i) =>
            e.grille ? (
              <button key={i} type="button" className={`${styles.tile} ${stateClass(i)}`} aria-pressed={choice === i} disabled={solved || verdict === "ko"} onClick={() => setChoice(i)}>
                <Rich text={o.texte} />
              </button>
            ) : (
              <button key={i} type="button" className={`${styles.option} ${stateClass(i)}`} aria-pressed={choice === i} disabled={solved || verdict === "ko"} onClick={() => setChoice(i)}>
                {!sobre && <span className={styles.letter}>{"ABCD"[i]}</span>}
                <span>
                  <Rich text={o.texte} />
                </span>
              </button>
            ),
          )}
        </div>
      </div>
      {verdict ? (
        <AnswerBanner
          ok={verdict === "ok"}
          sobre={sobre}
          lueurs={lueurs}
          texte={verdict === "ok" ? e.explication : wrong?.pourquoi ?? "Relis bien l'énoncé, puis essaie encore."}
          onAction={
            verdict === "ok"
              ? next
              : () => {
                  retry();
                  setChoice(null);
                }
          }
        />
      ) : (
        <Footer>
          <Button disabled={choice === null} onClick={() => verify(choice === e.bonne)}>
            Vérifier
          </Button>
        </Footer>
      )}
    </>
  );
}
