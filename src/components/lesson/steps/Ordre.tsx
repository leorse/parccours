"use client";

import styles from "../lesson.module.css";
import { useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { AnswerBanner, Button, Footer, Rich, plain } from "../ui";
import { useChallenge } from "./challenge";
import { ChallengeTag } from "./Qcm";

type OrdreEtape = Extract<Etape, { k: "ordre" }>;

// Remettre dans l'ordre : on touche les événements dans l'ordre pour remplir les cases ;
// les dates s'affichent à la vérification.
export function Ordre({ e }: { e: OrdreEtape }) {
  const { next } = useStep();
  const [slots, setSlots] = useStepState<(string | null)[]>("slots", () => e.ordre.map(() => null));
  const { verdict, solved, verify, retry, lueurs } = useChallenge();
  const locked = solved || verdict === "ko";
  const byId = Object.fromEntries(e.items.map((it) => [it.id, it]));
  const marks = slots.map((id, i) => id === e.ordre[i]);

  function pick(id: string) {
    const i = slots.indexOf(null);
    if (i < 0 || locked) return;
    setSlots(slots.map((s, k) => (k === i ? id : s)));
  }

  function unpick(i: number) {
    if (locked) return;
    setSlots(slots.map((s, k) => (k === i ? null : s)));
  }

  return (
    <>
      <div className={styles.body}>
        <ChallengeTag label={e.tag} />
        <h2 className={styles.title}>{e.titre}</h2>
        <div className={styles.options}>
          {slots.map((id, i) => (
            <button
              key={i}
              type="button"
              className={styles.slot}
              data-filled={id !== null}
              data-state={verdict ? (marks[i] ? "ok" : "ko") : undefined}
              onClick={() => unpick(i)}
              aria-label={id ? `Case ${i + 1} : ${plain(byId[id].texte)}, toucher pour retirer` : `Case ${i + 1}, vide`}
            >
              <span className={styles.num}>{i + 1}</span>
              <span>{id ? <Rich text={byId[id].texte} /> : e.invite ?? "Touche un événement…"}</span>
              {verdict && id && byId[id].date && (
                <span className={styles.date}>
                  <Rich text={byId[id].date} />
                </span>
              )}
            </button>
          ))}
        </div>
        {slots.includes(null) && (
          <>
            <div className={styles.sectionLabel}>Touche-les dans l&apos;ordre</div>
            <div className={styles.options}>
              {e.items
                .filter((it) => !slots.includes(it.id))
                .map((it) => (
                  <button key={it.id} type="button" className={styles.option} style={{ fontSize: 15, fontFamily: "var(--font-nunito)", fontWeight: 800 }} onClick={() => pick(it.id)}>
                    <span><Rich text={it.texte} /></span>
                  </button>
                ))}
            </div>
          </>
        )}
      </div>
      {verdict ? (
        <AnswerBanner
          ok={verdict === "ok"}
          lueurs={lueurs}
          texte={verdict === "ok" ? e.explication : e.indice ?? "Regarde les dates : certaines cases ne sont pas à leur place."}
          onAction={
            verdict === "ok"
              ? next
              : () => {
                  retry();
                  setSlots(slots.map((s, i) => (marks[i] ? s : null)));
                }
          }
        />
      ) : (
        <Footer>
          <Button disabled={slots.includes(null)} onClick={() => verify(marks.every(Boolean))}>
            Vérifier
          </Button>
        </Footer>
      )}
    </>
  );
}
