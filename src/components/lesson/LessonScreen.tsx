"use client";

import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ParkLamp } from "../park/LampView";
import styles from "./lesson.module.css";
import { useDebugEcran } from "@/lib/debug";
import { reponseEtape } from "../debug/reponses";
import { avecCalcul, CalculetteContext } from "./Calculette";
import { ProfContext } from "./prof";
import { ParkScene } from "./scenes";
import { StepContext, type StepApi } from "./stepContext";
import { lessonVars } from "./tokens";
import type { Etape, Lecon } from "./types";
import { Button, Footer, Icons, LessonHeader, Tag } from "./ui";
import { Bilan } from "./steps/Bilan";
import { Calcul } from "./steps/Calcul";
import { Carte } from "./steps/Carte";
import { Dialogue } from "./steps/Dialogue";
import { Monologue } from "./steps/Monologue";
import { Nombre } from "./steps/Nombre";
import { Ordre } from "./steps/Ordre";
import { Ouverte } from "./steps/Ouverte";
import { Probleme } from "./steps/Probleme";
import { Qcm } from "./steps/Qcm";
import { Saisie } from "./steps/Saisie";
import { Trace } from "./steps/Trace";
import { Trous } from "./steps/Trous";

type Props = {
  lecon: Lecon;
  /** Couleur de l'île du chapitre = couleur de la leçon. */
  ground: string;
  /** « MATH · 3ème · Divisibilité et nombres premiers ». */
  label: string;
  /** Numéro du réverbère (1 = le premier du parc). */
  numero: number;
  /** ✕ : retour au parc sans valider. */
  onExit: () => void;
  /** Bilan validé : le réverbère s'allume. */
  onComplete: (lueurs: number) => void;
};

const TYPE_LABEL: Record<Lecon["type"], string> = { cours: "Cours", exercices: "Exercices", histoire: "Histoire", problemes: "Problèmes" };

const isSobre = (e: Etape | undefined, l: Lecon) => (e?.ton ?? l.ton) === "sobre";

function countsAs(e: Etape, tuile: NonNullable<Lecon["tuile"]>, l: Lecon) {
  if (tuile === "tracés") return e.k === "trace";
  if (tuile === "calculs") return e.k === "calcul";
  if (l.compteTout && (e.k === "ouverte" || (e.k === "monologue" && !!e.suite) || (e.k === "dialogue" && e.interactif))) return true;
  return ["qcm", "trous", "ordre", "saisie", "nombre", "probleme"].includes(e.k) && !isSobre(e, l);
}

export function LessonScreen({ lecon, ground, label, numero, onExit, onComplete }: Props) {
  const fromPark = !!useContext(ParkLamp);
  const [step, setStep] = useState(-1); // -1 : écran d'ouverture
  const [header, setHeader] = useState<{ n: number; total: number; lantern: boolean } | null>(null);
  const store = useRef(new Map<string, unknown>()).current;
  const results = useRef(new Map<number, { lueurs: number; firstTry: boolean }>()).current;
  const backHandler = useRef<(() => boolean) | null>(null);
  const total = lecon.etapes.length;
  const tuile = lecon.tuile ?? "défis";
  const etape = step >= 0 ? lecon.etapes[step] : undefined;
  const sobre = isSobre(etape, lecon);
  const calcul =
    label.startsWith("MATH") &&
    (etape?.k === "nombre" ||
      etape?.k === "probleme" ||
      (etape?.k === "qcm" && avecCalcul(etape.enonce, etape.contexte, etape.phrase, etape.options.map((o) => o.texte))) ||
      (etape?.k === "trous" && avecCalcul(etape.phrase, etape.mots)));

  // Numéros des défis (« DÉFI 1 », « DÉFI 2 »…).
  const defis = useMemo(() => {
    let n = 0;
    return lecon.etapes.map((e) => (["qcm", "trous", "ordre", "nombre", "probleme"].includes(e.k) && !isSobre(e, lecon) ? ++n : undefined));
  }, [lecon]);

  const back = useCallback(() => {
    if (backHandler.current?.()) return true;
    if (step >= 0) {
      setStep(step - 1);
      return true;
    }
    return false;
  }, [step]);

  // Le retour système (Android, navigateur) fait la même chose que « ← ».
  const pushed = useRef(false);
  const backRef = useRef(back);
  useEffect(() => {
    backRef.current = back;
  });
  useEffect(() => {
    window.history.pushState({ parccoursLesson: true }, "");
    pushed.current = true;
    function onPop() {
      pushed.current = false;
      if (backRef.current()) {
        window.history.pushState({ parccoursLesson: true }, "");
        pushed.current = true;
      } else {
        onExitRef.current();
      }
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const leave = (cb: () => void) => {
    window.speechSynthesis?.cancel();
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
    cb();
  };
  const onExitRef = useRef(onExit);
  useEffect(() => {
    onExitRef.current = onExit;
  });

  const totals = useCallback(() => {
    let lueurs = 0;
    let reussis = 0;
    let n = 0;
    lecon.etapes.forEach((e, i) => {
      const r = results.get(i);
      // Les dialogues interactifs ne rapportent des lueurs que dans les leçons qui comptent tout.
      if (r && (e.k !== "dialogue" || lecon.compteTout)) lueurs += r.lueurs;
      if (countsAs(e, tuile, lecon)) {
        n++;
        if (r?.firstTry) reussis++;
      }
    });
    return { lueurs, reussis, defis: n };
  }, [lecon, results, tuile]);

  const api: StepApi | null = etape
    ? {
        index: step,
        ground,
        sobre,
        defi: defis[step],
        next: () => setStep((s) => Math.min(total - 1, s + 1)),
        result: (r) => results.set(step, r),
        setBackHandler: (fn) => {
          backHandler.current = fn;
        },
        setHeader,
        store,
        finish: () => leave(() => onComplete(totals().lueurs)),
        totals,
      }
    : null;

  useDebugEcran(() => ({
    titre: step < 0 ? "Ouverture" : `étape ${step + 1}/${total}`,
    reponse: etape ? reponseEtape(etape) : undefined,
    valider: { unite: "lueurs", min: 0, max: 300, defaut: totals().lueurs, fn: (n) => leave(() => onComplete(n)) },
    passer: step < total - 1 ? () => setStep(step + 1) : undefined,
  }));

  const discret = lecon.ton === "sobre" || lecon.etapes.some((e) => e.ton === "sobre");

  function renderStep(e: Etape) {
    switch (e.k) {
      case "carte":
        return <Carte e={e} />;
      case "dialogue":
        return <Dialogue e={e} />;
      case "monologue":
        return <Monologue e={e} />;
      case "qcm":
        return <Qcm e={e} />;
      case "trous":
        return <Trous e={e} />;
      case "ordre":
        return <Ordre e={e} />;
      case "saisie":
        return <Saisie e={e} />;
      case "trace":
        return <Trace e={e} />;
      case "calcul":
        return <Calcul exoId={e.exo} />;
      case "ouverte":
        return <Ouverte q={e} />;
      case "nombre":
        return <Nombre e={e} />;
      case "probleme":
        return <Probleme e={e} />;
      case "bilan":
        return <Bilan e={e} total={total} tuile={tuile} discret={discret} />;
    }
  }

  return (
    <ProfContext.Provider value={lecon.ami ?? null}>
      <div className={`${styles.root} ${sobre ? styles.sobre : ""} ${fromPark ? styles.fromPark : ""}`} style={lessonVars(ground, sobre)}>
        <div className={styles.column}>
          {etape && api ? (
            <>
              <LessonHeader
                n={header?.n ?? step + 1}
                total={header?.total ?? total}
                lantern={header?.lantern ?? true}
                onBack={back}
                onClose={() => leave(onExit)}
              />
              <StepContext.Provider value={api}>
                {/* key : chaque étape repart de sa propre mémoire */}
                <CalculetteContext.Provider key={step} value={calcul}>
                  <StepBody>{renderStep(etape)}</StepBody>
                </CalculetteContext.Provider>
              </StepContext.Provider>
            </>
          ) : (
            <Opening lecon={lecon} ground={ground} label={label} numero={numero} onStart={() => setStep(0)} onClose={() => leave(onExit)} />
          )}
        </div>
      </div>
    </ProfContext.Provider>
  );
}

function StepBody({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function Opening({ lecon, ground, label, numero, onStart, onClose }: { lecon: Lecon; ground: string; label: string; numero: number; onStart: () => void; onClose: () => void }) {
  return (
    <>
      <div className={styles.header}>
        <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Retour au parc">
          {Icons.close}
        </button>
        <span style={{ flex: 1 }} />
        <span className={styles.kicker} style={{ paddingRight: 8 }}>
          Leçon {numero}
        </span>
      </div>
      <div className={styles.body}>
        <div className={styles.scene}>
          <ParkScene ground={ground} lit={false} tall />
          <div className={`${styles.bubble} ${styles.sceneBubble}`}>{lecon.accroche}</div>
        </div>
        <Tag icon="book">{TYPE_LABEL[lecon.type]}</Tag>
        <div className={styles.kicker}>{label}</div>
        <h1 className={styles.bigTitle}>{lecon.titre}</h1>
        <p className={styles.muted} style={{ margin: 0, fontSize: 14.5 }}>
          {lecon.resume}
        </p>
        <div className={styles.chips}>
          {lecon.puces.map((p) => (
            <span key={p} className={styles.chip}>
              {p}
            </span>
          ))}
        </div>
      </div>
      <Footer>
        <Button onClick={onStart}>Commencer</Button>
      </Footer>
    </>
  );
}
