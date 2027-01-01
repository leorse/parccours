"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { useDebugEcran } from "@/lib/debug";
import { reponseEtape } from "../debug/reponses";
import { getProgress, marquerVus, sauverDM, terminerEvaluation, useProgress, type EssaiDM } from "@/lib/progress";
import { ETOILES, LIGHTS } from "../exam/rewards";
import { avecCalcul, CalculetteContext } from "../lesson/Calculette";
import { Prof, ProfContext, ProfDit, useProf } from "../lesson/prof";
import { ParkLamp } from "../park/LampView";
import styles from "../lesson/lesson.module.css";
import { choisir, construire, gabaritDe, nouvelleGraine } from "../lesson/notion/tirage";
import { GABARITS } from "../lesson/notion/gabarits";
import type { Notion, Reverbere } from "../lesson/notion/types";
import { NightScene, ParkScene } from "../lesson/scenes";
import { analyser, reussie } from "../lesson/steps/Ouverte";
import { lessonVars } from "../lesson/tokens";
import type { Etape } from "../lesson/types";
import { Button, Footer, Icons, Rich, Tag } from "../lesson/ui";
import { ChampReponse } from "./ChampReponse";
import { LUMIERES_10, palier, PALIERS, surDe, type Sur } from "./lueurs";
import { corriger, enonce, repondu, solution, texteReponse } from "./reponses";

// DM et contrôle sur 10, examen sur 20. DM et examen sont sauvegardés à chaque réponse et se reprennent ;
// le contrôle n'est gardé qu'en mémoire : le quitter, c'est le perdre.

type Props = {
  /** Clé du parc et position du réverbère dans ce parc. */
  parkKey: string;
  index: number;
  notion: Notion;
  reverbere: Reverbere;
  ground: string;
  label: string;
  onExit: () => void;
};

type Copie = { graine: number; cles: string[]; qs: Etape[]; reponses: (string[] | null)[]; i: number };
/** Ce qui change entre les trois : nom affiché, note maximale, reprise possible. */
type Genre = { nom: string; sur: Sur; garde: boolean; entrer: string; finir: string; rendre: string };
const GENRES: Record<string, Omit<Genre, "sur">> = {
  dm: { nom: "Devoir maison", garde: true, entrer: "Commencer", finir: "Rendre mon DM", rendre: "Rendre ton DM ?" },
  controle: { nom: "Contrôle", garde: false, entrer: "Entrer dans le contrôle", finir: "Terminer l'examen", rendre: "" },
  examen: { nom: "Examen", garde: true, entrer: "Commencer l'examen", finir: "Rendre ma copie", rendre: "Rendre ta copie ?" },
};
type Resultat = { copie: Copie; justes: boolean[]; note: number; gagne: number; avant: number | null };
type Phase = { k: "ouverture" } | { k: "questions"; copie: Copie } | { k: "analyse" } | { k: "resultat"; r: Resultat; correction: boolean };

export function Evaluation({ parkKey, index, notion, reverbere, ground, label, onExit }: Props) {
  const fromPark = !!useContext(ParkLamp);
  const genre: Genre = { ...GENRES[reverbere.type], sur: surDe(reverbere.type) ?? 10 };
  const { nom, sur, garde } = genre;
  const key = `${parkKey}/${index}`;
  const progress = useProgress();
  const enCours = garde ? reprendre(reverbere, progress.dm[key]) : null;
  const record = progress.records[key];
  const [phase, setPhase] = useState<Phase>({ k: "ouverture" });
  const [confirme, setConfirme] = useState<"quitter" | "rendre" | null>(null);

  function commencer() {
    let copie = garde ? reprendre(reverbere, getProgress().dm[key]) : null;
    if (!copie) {
      const graine = nouvelleGraine();
      const cles = choisir(reverbere.etapes, graine, getProgress().vus);
      copie = { graine, cles, qs: construire(reverbere.etapes, graine, cles)!, reponses: cles.map(() => null), i: 0 };
      marquerVus(cles);
    }
    changer(copie);
  }

  function changer(copie: Copie) {
    setPhase({ k: "questions", copie });
    if (garde) sauverDM(key, { graine: copie.graine, cles: copie.cles, reponses: copie.reponses, i: copie.i });
  }

  async function finir(copie: Copie) {
    setConfirme(null);
    setPhase({ k: "analyse" });
    const justes = await Promise.all(
      copie.qs.map(async (q, i) => {
        const r = copie.reponses[i];
        if (q.k !== "ouverte") return corriger(q, r);
        // Question rédigée : le point est acquis à partir de 2 critères sur 3, dont le raisonnement.
        return repondu(q, r) ? reussie(await analyser(q, r![0])) : false;
      }),
    );
    const note = justes.filter(Boolean).length;
    const { gagne, avant } = terminerEvaluation(parkKey, index, note, palier(note, sur), sur);
    setPhase({ k: "resultat", r: { copie, justes, note, gagne, avant }, correction: false });
  }

  // « ← » et le retour système font la même chose.
  const exited = useRef(false);
  const pushed = useRef(false);
  const backRef = useRef<() => void>(() => {});
  const exit = () => {
    exited.current = true;
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
    onExit();
  };
  const quitter = () => (garde || phase.k !== "questions" ? exit() : setConfirme("quitter"));
  function back() {
    if (confirme) setConfirme(null);
    else if (phase.k === "questions") {
      if (phase.copie.i > 0) changer({ ...phase.copie, i: phase.copie.i - 1 });
      else quitter();
    } else if (phase.k === "resultat" && phase.correction) setPhase({ ...phase, correction: false });
    else if (phase.k !== "analyse") exit();
  }
  useEffect(() => {
    backRef.current = back;
  });
  useEffect(() => {
    exited.current = false;
    window.history.pushState({ parccoursEvaluation: true }, "");
    pushed.current = true;
    function onPop() {
      pushed.current = false;
      backRef.current();
      if (!exited.current) {
        window.history.pushState({ parccoursEvaluation: true }, "");
        pushed.current = true;
      }
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useDebugEcran(() => ({
    titre: phase.k === "questions" ? `${nom} · question ${phase.copie.i + 1}/${phase.copie.qs.length}` : nom,
    reponse: phase.k === "questions" ? reponseEtape(phase.copie.qs[phase.copie.i]) : undefined,
    valider: {
      unite: `/ ${sur}`,
      min: 0,
      max: sur,
      defaut: sur,
      fn: (note) => {
        terminerEvaluation(parkKey, index, note, palier(note, sur), sur);
        exit();
      },
    },
    passer: phase.k === "questions" && phase.copie.i < phase.copie.qs.length - 1 ? () => changer({ ...phase.copie, i: phase.copie.i + 1 }) : undefined,
  }));

  return (
    <ProfContext.Provider value={notion.ami}>
      <div className={`${styles.root} ${fromPark ? styles.fromPark : ""}`} style={lessonVars(ground)}>
        <div className={styles.column}>
          {phase.k === "ouverture" && (
            <>
              <Entete titre={notion.titre} onBack={back} />
              <div className={styles.body}>
                <div className={styles.scene}>
                  <ParkScene ground={ground} lit={false} niveau={record?.meilleur} tall />
                </div>
                <Tag icon="star">{nom}</Tag>
                <div className={styles.kicker}>{label}</div>
                <h1 className={styles.bigTitle}>{reverbere.titre}</h1>
                <p className={styles.muted} style={{ margin: 0 }}>
                  {reverbere.resume}
                </p>
                <div className={styles.chips}>
                  {reverbere.puces.map((p) => (
                    <span key={p} className={styles.chip}>
                      {p}
                    </span>
                  ))}
                  {record && (
                    <span className={styles.chip}>
                      Record : {record.note}/{sur}
                    </span>
                  )}
                </div>
                <ProfDit humeur={garde ? "contente" : "calme"}>{reverbere.accroche}</ProfDit>
              </div>
              <Footer>
                <Button onClick={commencer}>{enCours ? (reverbere.type === "dm" ? "Reprendre mon DM" : "Reprendre l'examen") : genre.entrer}</Button>
              </Footer>
            </>
          )}

          {phase.k === "questions" && <Questions genre={genre} copie={phase.copie} onChange={changer} onBack={back} onClose={quitter} onEnd={() => (garde ? setConfirme("rendre") : finir(phase.copie))} />}

          {phase.k === "analyse" && (
            <div className={styles.body} role="status" style={{ justifyContent: "center", alignItems: "center" }}>
              <Prof humeur="pensive" size={72} className={styles.bob} />
              <Correcteur />
            </div>
          )}

          {phase.k === "resultat" &&
            (phase.correction ? (
              <Correction r={phase.r} onBack={back} />
            ) : (
              <Bilan r={phase.r} nom={nom} sur={sur} onBack={back} onExit={exit} onRetry={commencer} onCorrection={() => setPhase({ ...phase, correction: true })} />
            ))}

          {confirme && phase.k === "questions" && (
            <div className={styles.dialog} role="alertdialog" aria-modal="true">
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>{confirme === "quitter" ? "Quitter le contrôle ?" : genre.rendre}</h3>
                <p style={{ margin: 0 }}>
                  {confirme === "quitter"
                    ? "Tout sera perdu : tu recommenceras à la question 1, avec de nouvelles valeurs."
                    : `${phase.copie.qs.filter((q, i) => !repondu(q, phase.copie.reponses[i])).length} question(s) sans réponse. Après, tu ne pourras plus modifier.`}
                </p>
                <Button onClick={() => setConfirme(null)}>{confirme === "quitter" ? "Je continue" : "Pas encore"}</Button>
                <Button variant="ko" onClick={confirme === "quitter" ? exit : () => finir(phase.copie)}>
                  {confirme === "quitter" ? "Quitter" : "Rendre"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProfContext.Provider>
  );
}

function Correcteur() {
  return <p>{useProf().nom} corrige ta copie…</p>;
}

function reprendre(reverbere: Reverbere, essai: EssaiDM | undefined): Copie | null {
  if (!essai || essai.fini) return null;
  const qs = construire(reverbere.etapes, essai.graine, essai.cles);
  return qs && { graine: essai.graine, cles: essai.cles, qs, reponses: essai.reponses, i: essai.i };
}

function Entete({ titre, sub, onBack, onClose }: { titre: string; sub?: string; onBack: () => void; onClose?: () => void }) {
  return (
    <div className={styles.header}>
      <button type="button" className={styles.iconBtn} onClick={onBack} aria-label="Retour">
        {Icons.back}
      </button>
      <span className={styles.headerTitle}>
        <Rich text={titre} />
        {sub && <small>{sub}</small>}
      </span>
      {onClose ? (
        <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Quitter">
          {Icons.close}
        </button>
      ) : (
        <span style={{ width: 44 }} />
      )}
    </div>
  );
}

function Questions({ genre, copie, onChange, onBack, onClose, onEnd }: { genre: Genre; copie: Copie; onChange: (c: Copie) => void; onBack: () => void; onClose: () => void; onEnd: () => void }) {
  const { qs, reponses, i } = copie;
  const faites = qs.filter((q, k) => repondu(q, reponses[k])).length;
  const pastRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    pastRef.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [i]);

  return (
    <>
      <Entete titre={genre.nom} sub={`${faites} réponse${faites > 1 ? "s" : ""} sur ${qs.length}`} onBack={onBack} onClose={onClose} />
      <div className={styles.body}>
        <div className={styles.pastilles} ref={pastRef} role="group" aria-label="Aller à une question">
          {qs.map((q, k) => (
            <button key={k} type="button" data-i={k} className={styles.pastille} data-state={k === i ? "current" : repondu(q, reponses[k]) ? "answered" : "todo"} aria-label={`Question ${k + 1}`} aria-current={k === i} onClick={() => onChange({ ...copie, i: k })}>
              {k + 1}
            </button>
          ))}
        </div>
        <ChampReponse key={i} e={qs[i]} value={reponses[i] ?? []} onChange={(v) => onChange({ ...copie, reponses: reponses.map((r, k) => (k === i ? v : r)) })} />
        <div className={styles.status}>
          <Prof humeur="calme" size={32} />
          <span className={styles.muted}>Pas de correction avant la fin. Tu peux revenir sur une question.</span>
        </div>
      </div>
      <CalculetteContext.Provider value={qs[i].k !== "ouverte" && avecCalcul(qs[i])}>
        <Footer key={i}>
          {i === qs.length - 1 ? (
            <Button onClick={onEnd}>{genre.finir}</Button>
          ) : (
            <Button onClick={() => onChange({ ...copie, i: i + 1 })}>Suivante</Button>
          )}
        </Footer>
      </CalculetteContext.Provider>
    </>
  );
}

function Bilan({ r, nom, sur, onBack, onExit, onRetry, onCorrection }: { r: Resultat; nom: string; sur: Sur; onBack: () => void; onExit: () => void; onRetry: () => void; onCorrection: () => void }) {
  const p = palier(r.note, sur);
  const light = LIGHTS[LUMIERES_10[p]];
  const aRevoir = [...new Set(r.copie.cles.filter((_, i) => !r.justes[i]).map((c) => GABARITS[gabaritDe(c)].libelle))];
  const nomLumiere = (k: number) => ["", "à 1 étoile", "à 2 étoiles", "à 3 étoiles", ""][k];
  const message =
    r.avant === null || p > r.avant
      ? p === 0
        ? "Pas encore de lumière, mais tu as essayé. On recommence quand tu veux !"
        : p === 4
          ? "Tu gagnes l'étoile de platine !"
          : `Ton réverbère passe ${nomLumiere(p)} !`
      : p === r.avant
        ? "Tu confirmes !"
        : "Ta meilleure lumière reste allumée. Bel entraînement !";

  return (
    <>
      <Entete titre={`${nom} · résultat`} onBack={onBack} />
      <div className={styles.body}>
        <div className={styles.scene}>
          <NightScene glass={p ? light.glass : null} halo={light.halo} platine={p === 4} etoiles={ETOILES[LUMIERES_10[p]]} humeur={p >= 3 ? "ravie" : p ? "contente" : "pensive"} />
        </div>
        <div className={styles.score}>{r.note}/{sur}</div>
        <div className={styles.gauge} role="img" aria-label={`Score ${r.note} sur ${sur}`}>
          <div className={styles.gaugeFill} style={{ width: `${(r.note / sur) * 100}%`, background: p ? light.glass : "#d9d2c2" }} />
          {PALIERS[sur].map((s, k) => (
            <span key={s} className={styles.gaugeMark} style={{ left: `${(s / sur) * 100}%`, background: LIGHTS[LUMIERES_10[k + 1]].glass }} />
          ))}
        </div>
        <ProfDit humeur={p >= 3 ? "ravie" : "contente"}>
          {message} <strong>+{r.gagne} lueurs</strong>
        </ProfDit>
        {aRevoir.length > 0 && (
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>À revoir</h3>
            <ul className={styles.checks} style={{ marginTop: 6 }}>
              {aRevoir.slice(0, 3).map((m) => (
                <li key={m}>
                  <span style={{ color: "#e07a2c" }}>●</span> {m}
                </li>
              ))}
              {aRevoir.length > 3 && <li className={styles.muted}>+ {aRevoir.length - 3} autres</li>}
            </ul>
          </div>
        )}
      </div>
      <Footer>
        <Button onClick={onExit}>Retour au parc</Button>
        <button type="button" className={styles.link} onClick={onCorrection}>
          Voir la correction
        </button>
        <button type="button" className={styles.link} onClick={onRetry}>
          Recommencer avec de nouvelles valeurs
        </button>
      </Footer>
    </>
  );
}

function Correction({ r, onBack }: { r: Resultat; onBack: () => void }) {
  return (
    <>
      <Entete titre="Correction" onBack={onBack} />
      <div className={styles.body}>
        <ol className={styles.correction}>
          {r.copie.qs.map((q, i) => (
            <li key={i}>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                {r.justes[i] ? Icons.check : Icons.warn}
                <strong>
                  {i + 1}. <Rich text={enonce(q)} />
                </strong>
              </div>
              <div style={{ marginTop: 4, paddingLeft: 26 }}>
                <div style={{ color: r.justes[i] ? "#2c6b55" : "#a2481a" }}>
                  Ta réponse : <Rich text={texteReponse(q, r.copie.reponses[i])} />
                </div>
                <div className={styles.muted}>
                  Corrigé : <Rich text={solution(q)} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Footer>
        <Button onClick={onBack}>Retour au résultat</Button>
      </Footer>
    </>
  );
}
