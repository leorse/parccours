"use client";

import { useEffect, useRef } from "react";
import styles from "../lesson.module.css";
import { Prof, useProf } from "../prof";
import { GribouilleAvatar } from "../../mascot/Gribouille";
import { AMIS, AmiAvatar } from "../characters";
import { FriendScene } from "../scenes";
import { useBackHandler, useStep, useStepState } from "../stepContext";
import type { Etape, Humeur, Replique } from "../types";
import { Button, Footer, Rich, Tag } from "../ui";

type DialogueEtape = Extract<Etape, { k: "dialogue" }>;

// Dialogue façon « C'est pas sorcier » : Gribouille pose les questions, le prof de la leçon a les réponses.
// Vide au départ : une réplique s'ajoute à chaque SUITE,
// « ← » retire la dernière. Interactif : certaines répliques sont des questions à l'élève.
export function Dialogue({ e }: { e: DialogueEtape }) {
  const { next, ground, setHeader, index, result } = useStep();
  const ami = useProf().ami ?? "noisette";
  const [count, setCount] = useStepState("count", 0);
  const [answers, setAnswers] = useStepState<Record<number, number>>("answers", {});
  const [missed, setMissed] = useStepState("missed", false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const total = e.repliques.length;
  const nom = AMIS[ami].nom;

  useEffect(() => {
    setHeader({ n: count, total, lantern: false });
    return () => setHeader(null);
  }, [count, total, setHeader]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [count, answers]);

  useBackHandler(() => {
    if (count === 0) return false;
    const removed = count - 1;
    if (answers[removed] !== undefined) {
      const rest = { ...answers };
      delete rest[removed];
      setAnswers(rest);
    }
    setCount(removed);
    return true;
  });

  // Un dialogue interactif est un défi : réussi quand toutes ses questions ont leur bonne réponse.
  function choose(i: number, k: number) {
    const nextAnswers = { ...answers, [i]: k };
    setAnswers(nextAnswers);
    const q = e.repliques[i];
    const faute = missed || (q.qui === "question" && k !== q.bonne);
    if (faute) setMissed(true);
    if (e.repliques.every((r, j) => r.qui !== "question" || nextAnswers[j] === r.bonne)) result({ lueurs: 10, firstTry: !faute });
  }

  const shown = e.repliques.slice(0, count);
  // Humeur de Gribouille : celle de la dernière réplique qui en précise une (pensive au départ).
  const humeur = humeurAt(e.repliques, count - 1);
  const lastIdx = count - 1;
  const last = shown[lastIdx];
  const blocked = last?.qui === "question" && answers[lastIdx] !== last.bonne;

  let label: string;
  if (count === 0) label = e.interactif ? "C'est parti" : "Lire l'histoire";
  else if (blocked) label = "Aide Gribouille";
  else if (count < total) label = "Suite";
  else label = index === 0 && !e.interactif ? "Commencer la leçon" : "Continuer";

  return (
    <>
      <div className={styles.body} ref={bodyRef}>
        <div className={styles.tagRow}>
          <Tag icon={e.interactif ? "bolt" : "book"}>{e.interactif ? "Dialogue" : "Histoire"}</Tag>
          <span>{e.titre}</span>
        </div>
        <FriendScene ami={ami} ground={ground} humeur={humeur} />
        {count === 0 ? (
          <div className={styles.empty}>
            <GribouilleAvatar humeur="pensive" size={60} className={styles.bob} />
            <p style={{ margin: 0 }}>{e.invitation}</p>
          </div>
        ) : (
          <div className={styles.chat} aria-live="polite">
            {shown.map((r, i) =>
              r.qui === "question" ? (
                <div key={i} className={styles.ask}>
                  <div className={styles.askHead}>
                    <Tag icon="bolt">À toi</Tag>
                    <span>
                      <Rich text={r.texte} />
                    </span>
                  </div>
                  <div className={styles.askOptions} role="group" aria-label="Réponses">
                    {r.options.map((o, k) => {
                      const chosen = answers[i] === k;
                      const solved = answers[i] === r.bonne;
                      const cls = chosen ? (k === r.bonne ? styles.optionOk : styles.optionKo) : "";
                      return (
                        <button
                          key={k}
                          type="button"
                          className={`${styles.option} ${cls}`}
                          aria-pressed={chosen}
                          disabled={solved || i !== lastIdx}
                          onClick={() => choose(i, k)}
                        >
                          <span><Rich text={o} /></span>
                        </button>
                      );
                    })}
                  </div>
                  {answers[i] !== undefined && (
                    <div className={answers[i] === r.bonne ? styles.feedbackOk : styles.feedbackKo} role="status">
                      <Rich text={answers[i] === r.bonne ? r.ok : r.kos?.[answers[i]] || r.ko} />
                    </div>
                  )}
                </div>
              ) : (
                <div key={i} className={`${styles.msg} ${r.qui === "prof" ? styles.msgProf : styles.msgGribouille}`}>
                  {r.qui === "prof" ? <AmiAvatar ami={ami} size={38} /> : <GribouilleAvatar humeur={humeurAt(e.repliques, i)} size={38} />}
                  <div className={styles.msgText}>
                    <span className={styles.srOnly}>{r.qui === "prof" ? `${nom} : ` : "Gribouille : "}</span>
                    <Rich text={r.texte} />
                  </div>
                </div>
              ),
            )}
          </div>
        )}
      </div>
      <Footer>
        <Button disabled={blocked} onClick={() => (count < total ? setCount(count + 1) : next())}>
          {label}
        </Button>
      </Footer>
    </>
  );
}

function humeurAt(reps: Replique[], i: number): Humeur {
  for (let k = i; k >= 0; k--) {
    const r = reps[k];
    if (r.qui !== "question" && r.humeur) return r.humeur;
  }
  return "pensive";
}
