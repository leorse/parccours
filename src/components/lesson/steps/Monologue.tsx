"use client";

import { useEffect, useRef } from "react";
import styles from "../lesson.module.css";
import { useProf } from "../prof";
import { ProfStage } from "../scenes";
import { useBackHandler, useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { Button, Footer, Icons, Rich, Tag, speak } from "../ui";
import { Ouverte } from "./Ouverte";

type MonologueEtape = Extract<Etape, { k: "monologue" }>;

// « Rainette fait le point » (le prof de la leçon) : la première bulle est là dès l'arrivée, les autres suivent une à une,
// puis on enchaîne sur une question ouverte.
export function Monologue({ e }: { e: MonologueEtape }) {
  const { next, ground } = useStep();
  const { ami, nom } = useProf();
  const [count, setCount] = useStepState("count", 1);
  const [phase, setPhase] = useStepState<"talk" | "ask">("phase", "talk");
  const [voice, setVoice] = useStepState("voice", false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const total = e.bulles.length;

  useBackHandler(() => {
    if (phase === "ask") {
      setPhase("talk");
      return true;
    }
    if (count > 1) {
      show(count - 1);
      return true;
    }
    return false;
  });

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [count]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (phase === "ask" && e.suite) return <Ouverte q={e.suite} prefix="suite" />;

  // Voix activée : chaque bulle affichée est lue à son tour.
  function show(n: number) {
    setCount(n);
    if (voice) speak(e.bulles[n - 1]);
  }

  function listen() {
    setVoice(true);
    speak(e.bulles.slice(0, count).join(" "));
  }

  let label: string;
  if (count < total) label = "Suite";
  else label = e.suite ? "À moi de jouer" : "Continuer";

  return (
    <>
      <div className={styles.body} ref={bodyRef}>
        <Tag icon="bulb">{nom} fait le point</Tag>
        <div className={styles.scene}>
          <ProfStage ami={ami} ground={ground} speaking />
          <button type="button" className={styles.listen} onClick={listen} aria-label={`Écouter ${nom} à voix haute`}>
            {Icons.speaker} Écouter
          </button>
        </div>
        <div className={styles.chat} aria-live="polite">
          {e.bulles.slice(0, count).map((b, i) => (
            <div key={i} className={styles.bubble} style={{ marginRight: 24 }}>
              <Rich text={b} />
            </div>
          ))}
        </div>
      </div>
      <Footer>
        <Button
          onClick={() => {
            if (count < total) show(count + 1);
            else if (e.suite) setPhase("ask");
            else next();
          }}
        >
          {label}
        </Button>
      </Footer>
    </>
  );
}
