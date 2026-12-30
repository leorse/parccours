"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useDebugEcran } from "@/lib/debug";
import { recordExam, useProgress } from "@/lib/progress";
import { reponseExamen } from "../debug/reponses";
import styles from "../lesson/lesson.module.css";
import { Prof, ProfContext, ProfDit } from "../lesson/prof";
import { NightScene, ParkScene } from "../lesson/scenes";
import { lessonVars } from "../lesson/tokens";
import type { Ami, Humeur, NiveauExamen, QuestionExamen, Recompense } from "../lesson/types";
import { Button, Footer, Icons, LanternIcon, Tag } from "../lesson/ui";
import { avecCalcul, CalculetteContext } from "../lesson/Calculette";
import { bestReward, ETOILES, LIGHTS, NIVEAUX, nextTier, rewardFor, SEUILS } from "./rewards";

type Props = {
  chapterKey: string;
  /** « MATH · 3ème ». */
  label: string;
  chapterTitle: string;
  ground: string;
  questions: QuestionExamen[];
  /** Le prof qui fait passer les épreuves. */
  ami: Ami;
  onExit: () => void;
};

type Phase =
  | { k: "hub" }
  | { k: "rules" }
  | { k: "exam"; niveau: NiveauExamen; qs: QuestionExamen[]; answers: (number | null)[]; i: number }
  | { k: "result"; niveau: NiveauExamen; qs: QuestionExamen[]; answers: (number | null)[]; correction: boolean };

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const NOM_LUMIERE: Record<Recompense, string> = {
  eteint: "Pas encore de lumière",
  lueur: "Des lueurs",
  etoile1: "1 étoile",
  etoile2: "2 étoiles",
  etoile3: "3 étoiles",
  platine: "Étoile de platine !",
};

export function ExamFlow({ chapterKey, label, chapterTitle, ground, ami, questions, onExit }: Props) {
  const [phase, setPhase] = useState<Phase>({ k: "hub" });
  const progress = useProgress();
  const levels = progress.exams[chapterKey];
  const best = bestReward(levels);

  // Retour système = « ← ».
  const backRef = useRef<() => void>(() => {});
  const pushed = useRef(false);
  useEffect(() => {
    window.history.pushState({ parccoursExam: true }, "");
    pushed.current = true;
    function onPop() {
      pushed.current = false;
      backRef.current();
      if (!exited.current) {
        window.history.pushState({ parccoursExam: true }, "");
        pushed.current = true;
      }
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function start(niveau: NiveauExamen) {
    const n = NIVEAUX[niveau].questions;
    const qs = shuffle(questions).slice(0, n);
    setPhase({ k: "exam", niveau, qs, answers: qs.map(() => null), i: 0 });
  }

  function finish(p: Extract<Phase, { k: "exam" }>) {
    const score = p.qs.filter((q, i) => p.answers[i] === q.bonne).length;
    const missed = [...new Set(p.qs.filter((q, i) => p.answers[i] !== q.bonne).map((q) => q.notion))];
    recordExam(chapterKey, p.niveau, score, missed, p.niveau === "doux" ? score * 5 : 0);
    setPhase({ k: "result", niveau: p.niveau, qs: p.qs, answers: p.answers, correction: false });
  }

  const exited = useRef(false);
  const exit = () => {
    exited.current = true;
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
    onExit();
  };

  backRef.current = () => {
    if (phase.k === "hub") exit();
    else if (phase.k === "exam") {
      if (phase.i > 0) setPhase({ ...phase, i: phase.i - 1 });
      else setPhase({ k: "hub" });
    } else if (phase.k === "result" && phase.correction) setPhase({ ...phase, correction: false });
    else setPhase({ k: "hub" });
  };
  const back = () => backRef.current();

  useDebugEcran(() => {
    const niveau = phase.k === "hub" || phase.k === "rules" ? undefined : phase.niveau;
    const n = niveau ? NIVEAUX[niveau].questions : 10;
    return {
      titre: phase.k === "exam" ? `${NIVEAUX[phase.niveau].nom} · question ${phase.i + 1}/${phase.qs.length}` : "Examen",
      reponse: phase.k === "exam" ? reponseExamen(phase.qs[phase.i]) : undefined,
      // Au hub, on valide le niveau « Épreuve » ; sinon le niveau en cours.
      valider: {
        unite: `/ ${n}`,
        min: 0,
        max: n,
        defaut: n,
        fn: (score) => {
          const nv = niveau ?? "sur10";
          recordExam(chapterKey, nv, score, [], nv === "doux" ? score * 5 : 0);
          exit();
        },
      },
      passer: phase.k === "exam" && phase.i < phase.qs.length - 1 ? () => setPhase({ ...phase, i: phase.i + 1 }) : undefined,
    };
  });

  return (
    <ProfContext.Provider value={ami}>
      <div className={styles.root} style={lessonVars(ground)}>
        <div className={styles.column}>
          {phase.k === "hub" && <Hub label={label} chapterTitle={chapterTitle} best={best} levels={levels} onBack={back} onStart={start} onRules={() => setPhase({ k: "rules" })} />}
          {phase.k === "rules" && <Rules onBack={back} />}
          {phase.k === "exam" && <Question math={chapterKey.startsWith("math/")} p={phase} onBack={back} onClose={() => setPhase({ k: "hub" })} onChange={setPhase} onFinish={finish} />}
          {phase.k === "result" && (phase.correction ? <Correction p={phase} onBack={back} /> : <Result p={phase} ground={ground} onBack={back} onExit={exit} onRetry={() => start(phase.niveau)} onCorrection={() => setPhase({ ...phase, correction: true })} />)}
        </div>
      </div>
    </ProfContext.Provider>
  );
}

function SimpleHeader({ title, onBack, sub, onClose }: { title: string; onBack: () => void; sub?: string; onClose?: () => void }) {
  return (
    <div className={styles.header}>
      <button type="button" className={styles.iconBtn} onClick={onBack} aria-label="Retour">
        {Icons.back}
      </button>
      {sub ? (
        <span className={styles.headerTitle}>
          {title}
          <small>{sub}</small>
        </span>
      ) : (
        <span className={styles.headerLeft}>{title}</span>
      )}
      {onClose ? (
        <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Quitter l'examen">
          {Icons.close}
        </button>
      ) : (
        sub && <span style={{ width: 44 }} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Choix de l'examen                                                   */
/* ------------------------------------------------------------------ */

function Hub({
  label,
  chapterTitle,
  best,
  levels,
  onBack,
  onStart,
  onRules,
}: {
  label: string;
  chapterTitle: string;
  best: Recompense;
  levels: Partial<Record<NiveauExamen, number>> | undefined;
  onBack: () => void;
  onStart: (n: NiveauExamen) => void;
  onRules: () => void;
}) {
  const light = LIGHTS[best];
  return (
    <>
      <SimpleHeader title="Examen du chapitre" onBack={onBack} />
      <div className={styles.body}>
        <div className={styles.scene}>
          <NightScene glass={best === "eteint" ? null : light.glass} halo={light.halo} platine={best === "platine"} etoiles={ETOILES[best]} humeur="contente" showGribouille={false} />
          <span className={styles.sceneLabel} style={{ fontSize: 13, background: light.pill }}>
            Grand réverbère · {best === "eteint" ? "éteint" : best === "lueur" ? "des lueurs" : light.nom}
          </span>
        </div>
        <div className={styles.kicker}>{label}</div>
        <h1 className={styles.title}>{chapterTitle}</h1>
        {(Object.keys(NIVEAUX) as NiveauExamen[]).map((n) => {
          const score = levels?.[n];
          const r = score === undefined ? null : rewardFor(n, score);
          const desc = n === "doux" ? "5 questions · sans note" : n === "sur10" ? "10 questions · jusqu'à 3 étoiles" : "20 questions · jusqu'à l'étoile de platine";
          const record =
            score === undefined ? "Pas encore tenté" : n === "doux" ? `Record : ${score} lueur${score > 1 ? "s" : ""}` : `Record : ${r === "eteint" ? "éteint" : LIGHTS[r!].nom} · ${score}/${NIVEAUX[n].sur}`;
          return (
            <button key={n} type="button" className={`${styles.card} ${styles.examLevel}`} onClick={() => onStart(n)}>
              <LanternIcon glass={r && r !== "eteint" ? LIGHTS[r].glass : "#ffffff"} size={26} lit={!!r && r !== "eteint"} />
              <span style={{ flex: 1 }}>
                <strong>{NIVEAUX[n].nom}</strong>
                <span className={styles.badge}>{NIVEAUX[n].badge}</span>
                <span className={styles.muted} style={{ display: "block" }}>
                  {desc}
                </span>
                <span className={styles.record} style={{ background: r ? LIGHTS[r].pill : "#ebe3cf" }}>
                  {record}
                </span>
              </span>
              {Icons.chevron}
            </button>
          );
        })}
        <button type="button" className={styles.link} onClick={onRules}>
          Comment gagner les lumières ?
        </button>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Règle des lumières                                                  */
/* ------------------------------------------------------------------ */

function Rules({ onBack }: { onBack: () => void }) {
  const rows: { r: Recompense; titre: string; texte: string }[] = [
    { r: "lueur", titre: "Lueurs", texte: "Petit défi : chaque bonne réponse allume une lueur. Pas de note." },
    { r: "etoile1", titre: "1 étoile", texte: `À partir de ${SEUILS.sur10[0]}/10 ou ${SEUILS.sur20[0]}/20` },
    { r: "etoile2", titre: "2 étoiles", texte: `À partir de ${SEUILS.sur10[1]}/10 ou ${SEUILS.sur20[1]}/20` },
    { r: "etoile3", titre: "3 étoiles", texte: `À partir de ${SEUILS.sur10[2]}/10 ou ${SEUILS.sur20[2]}/20` },
    { r: "platine", titre: "Platine", texte: "20/20 au grand examen, sans aucune faute" },
  ];
  return (
    <>
      <SimpleHeader title="Les lumières du réverbère" onBack={onBack} />
      <div className={styles.body}>
        <ProfDit>Ta meilleure lumière reste allumée sur le grand réverbère du chapitre !</ProfDit>
        <div className={styles.card} style={{ padding: "4px 16px" }}>
          {rows.map((row) => (
            <div key={row.r} className={styles.rewardRow}>
              <LanternIcon glass={LIGHTS[row.r].glass} size={24} />
              <div>
                <span className={styles.record} style={{ background: LIGHTS[row.r].pill, marginTop: 0 }}>
                  {row.titre}
                </span>
                <div style={{ marginTop: 3 }}>{row.texte}</div>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.muted}>En dessous, le réverbère reste sans étoile… pour l&apos;instant : tu peux retenter quand tu veux.</p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Une question d'examen                                               */
/* ------------------------------------------------------------------ */

function Question({
  math,
  p,
  onBack,
  onClose,
  onChange,
  onFinish,
}: {
  math: boolean;
  p: Extract<Phase, { k: "exam" }>;
  onBack: () => void;
  onClose: () => void;
  onChange: (p: Phase) => void;
  onFinish: (p: Extract<Phase, { k: "exam" }>) => void;
}) {
  const q = p.qs[p.i];
  const n = p.qs.length;
  const done = p.answers.filter((a) => a !== null).length;
  const last = p.i === n - 1;
  const short = q.options.every((o) => o.length <= 5);
  const pastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    pastRef.current?.querySelector<HTMLElement>(`[data-i="${p.i}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [p.i]);

  const choose = (k: number) => onChange({ ...p, answers: p.answers.map((a, i) => (i === p.i ? k : a)) });

  return (
    <>
      <SimpleHeader title={NIVEAUX[p.niveau].nom} sub={`${done} réponse${done > 1 ? "s" : ""} sur ${n}`} onBack={onBack} onClose={onClose} />
      <div className={styles.body}>
        <div className={styles.pastilles} ref={pastRef} role="group" aria-label="Aller à une question">
          {p.qs.map((_, i) => (
            <button
              key={i}
              type="button"
              data-i={i}
              className={styles.pastille}
              data-state={i === p.i ? "current" : p.answers[i] !== null ? "answered" : "todo"}
              aria-label={`Question ${i + 1}${p.answers[i] !== null ? ", répondue" : ""}`}
              aria-current={i === p.i}
              onClick={() => onChange({ ...p, i })}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className={styles.tagRow} style={{ justifyContent: "space-between" }}>
          <Tag icon="star">{NIVEAUX[p.niveau].badge}</Tag>
          <span style={{ fontSize: 14 }}>
            Question {p.i + 1} / {n}
          </span>
        </div>
        <div className={styles.card} style={{ minHeight: 90 }}>
          <div className={styles.title} style={{ fontSize: 21 }}>
            {q.enonce}
          </div>
        </div>
        <div className={short ? styles.grid : styles.options} role="group" aria-label="Réponses">
          {q.options.map((o, k) =>
            short ? (
              <button key={k} type="button" className={`${styles.tile} ${styles.tileSmall}`} aria-pressed={p.answers[p.i] === k} onClick={() => choose(k)}>
                {o}
              </button>
            ) : (
              <button key={k} type="button" className={styles.option} aria-pressed={p.answers[p.i] === k} onClick={() => choose(k)}>
                <span className={styles.letter}>{"ABCD"[k]}</span>
                {o}
              </button>
            ),
          )}
        </div>
        <div className={styles.status}>
          <Prof humeur="calme" size={32} />
          <span className={styles.muted}>Pas de correction pendant l&apos;examen : tu verras tout à la fin. Tu peux revenir sur une question.</span>
        </div>
      </div>
      <CalculetteContext.Provider value={math && avecCalcul(q.enonce, q.options)}>
        <Footer key={p.i}>
          {last ? (
            <Button onClick={() => onFinish(p)}>Terminer l&apos;examen</Button>
          ) : (
            <Button onClick={() => onChange({ ...p, i: p.i + 1 })}>Suivante</Button>
          )}
        </Footer>
      </CalculetteContext.Provider>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Résultat                                                            */
/* ------------------------------------------------------------------ */

function Result({
  p,
  ground,
  onBack,
  onExit,
  onRetry,
  onCorrection,
}: {
  p: Extract<Phase, { k: "result" }>;
  ground: string;
  onBack: () => void;
  onExit: () => void;
  onRetry: () => void;
  onCorrection: () => void;
}) {
  const score = p.qs.filter((q, i) => p.answers[i] === q.bonne).length;
  const missed = useMemo(() => [...new Set(p.qs.filter((q, i) => p.answers[i] !== q.bonne).map((q) => q.notion))], [p]);

  if (p.niveau === "doux") {
    return (
      <>
        <SimpleHeader title="Petit défi · terminé" onBack={onBack} />
        <div className={styles.body}>
          <div className={styles.scene}>
            <ParkScene ground={ground} lit={score > 0} humeur={score === p.qs.length ? "ravie" : "contente"} />
          </div>
          <h2 className={styles.title} style={{ textAlign: "center" }}>
            {score === 0 ? "Aucune lueur cette fois" : `Tu as allumé ${score} lueur${score > 1 ? "s" : ""} !`}
          </h2>
          <div className={`${styles.card} ${styles.lanterns}`} aria-label={`${score} lueurs allumées sur ${p.qs.length}`}>
            {p.qs.map((_, i) => (
              <LanternIcon key={i} glass={LIGHTS.lueur.glass} lit={i < score} size={40} />
            ))}
          </div>
          <p className={styles.muted} style={{ textAlign: "center", margin: 0 }}>
            Pas de note dans un petit défi : juste des lueurs.
          </p>
          <ProfDit humeur={missed.length ? "contente" : "ravie"}>
            {missed.length === 0
              ? "Sans faute ! Toutes les lueurs sont allumées."
              : missed.length === 1
                ? `Une question t'a échappé : « ${missed[0]} ». Elle reviendra dans une prochaine leçon.`
                : `Quelques questions t'ont échappé : « ${missed[0]} »… Elles reviendront dans une prochaine leçon.`}
          </ProfDit>
        </div>
        <Footer>
          <Button onClick={onExit}>Continuer</Button>
          <button type="button" className={styles.link} onClick={onRetry}>
            Rejouer le petit défi
          </button>
        </Footer>
      </>
    );
  }

  const niveau = p.niveau;
  const sur = NIVEAUX[niveau].sur;
  const r = rewardFor(niveau, score);
  const light = LIGHTS[r];
  const tier = nextTier(niveau, score);
  const humeur: Humeur = r === "etoile3" || r === "platine" ? "ravie" : r === "eteint" ? "pensive" : "contente";
  const marks = [...SEUILS[niveau], ...(niveau === "sur20" ? [20] : [])];
  const markColor = [LIGHTS.etoile1.glass, LIGHTS.etoile2.glass, LIGHTS.etoile3.glass, LIGHTS.platine.glass];

  return (
    <>
      <SimpleHeader title={`${NIVEAUX[niveau].nom} · résultat`} onBack={onBack} />
      <div className={styles.body}>
        <div className={styles.scene}>
          <NightScene glass={r === "eteint" ? null : light.glass} halo={light.halo} platine={r === "platine"} etoiles={ETOILES[r]} humeur={humeur} />
          <span className={styles.sceneLabel} style={{ background: light.pill }}>
            {NOM_LUMIERE[r]}
          </span>
        </div>
        <div className={styles.score}>
          {score}/{sur}
        </div>
        <div className={styles.gauge} role="img" aria-label={`Score ${score} sur ${sur}, paliers à ${marks.join(", ")}`}>
          <div className={styles.gaugeFill} style={{ width: `${(score / sur) * 100}%`, background: r === "eteint" ? "#d9d2c2" : light.glass }} />
          {marks.map((m, i) => (
            <span key={m} className={styles.gaugeMark} style={{ left: `${(m / sur) * 100}%`, background: markColor[i] }} />
          ))}
        </div>
        <p style={{ textAlign: "center", margin: "4px 0 0", fontWeight: 800, fontSize: 14 }}>
          {r === "platine"
            ? "Sans faute ! L'étoile de platine est à toi."
            : tier
              ? `Encore ${tier.manque} point${tier.manque > 1 ? "s" : ""} pour ${tier.nom}.`
              : "La plus belle lumière de l'épreuve est à toi !"}
        </p>
        {missed.length > 0 && (
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>À revoir</h3>
            <ul className={styles.checks} style={{ marginTop: 6 }}>
              {missed.slice(0, 3).map((m) => (
                <li key={m}>
                  <span style={{ color: "#e07a2c" }}>●</span> {m}
                </li>
              ))}
              {missed.length > 3 && <li className={styles.muted}>+ {missed.length - 3} autres</li>}
            </ul>
          </div>
        )}
      </div>
      <Footer>
        <Button onClick={onExit}>Retour au parc</Button>
        <button type="button" className={styles.link} onClick={onCorrection}>
          Voir la correction
        </button>
      </Footer>
    </>
  );
}

function Correction({ p, onBack }: { p: Extract<Phase, { k: "result" }>; onBack: () => void }) {
  return (
    <>
      <SimpleHeader title="Correction" onBack={onBack} />
      <div className={styles.body}>
        <ol className={styles.correction}>
          {p.qs.map((q, i) => {
            const a = p.answers[i];
            const ok = a === q.bonne;
            return (
              <li key={i}>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  {ok ? Icons.check : Icons.warn}
                  <strong>
                    {i + 1}. {q.enonce}
                  </strong>
                </div>
                <div style={{ marginTop: 4, paddingLeft: 26 }}>
                  {!ok && (
                    <div style={{ color: "#a2481a" }}>
                      Ta réponse : {a === null ? "aucune" : q.options[a]}
                    </div>
                  )}
                  <div style={{ color: "#2c6b55" }}>Bonne réponse : {q.options[q.bonne]}</div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <Footer>
        <Button onClick={onBack}>Retour au résultat</Button>
      </Footer>
    </>
  );
}
