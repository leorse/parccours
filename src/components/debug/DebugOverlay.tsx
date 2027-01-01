"use client";

import { useEffect, useState } from "react";
import { installerCommandeDebug, setDebug, useDebug, useDebugContexte, useDebugParcCourant } from "@/lib/debug";
import { debugFixerExamen, debugFixerReverbere, useProgress } from "@/lib/progress";
import { getReverbere } from "../lesson/notion";
import { getPark } from "../park/data";
import { LIGHTS, NIVEAUX } from "../exam/rewards";
import { LUMIERES_10, surDe } from "../evaluation/lueurs";
import type { NiveauExamen } from "../lesson/types";
import styles from "./debug.module.css";

type Panneau = "reponse" | "valider" | "scores" | null;

const NOMS = ["éteint", "bronze", "argent", "or", "platine"];

/** Scores du parc courant : chaque réverbère et chaque niveau d'examen peut être remis à n'importe quel état. */
function Scores({ parkKey, chapterKey }: { parkKey: string; chapterKey: string }) {
  const progress = useProgress();
  const seen = progress.seen[parkKey] ?? 0;
  const total = getPark(parkKey, 0).parts.reduce((a, b) => a + b, 0);
  const levels = progress.exams[chapterKey] ?? {};
  return (
    <div className={styles.pop}>
      <h4>Scores du parc</h4>
      {Array.from({ length: total }, (_, i) => {
        const rev = getReverbere(parkKey, i)?.reverbere;
        const sur = surDe(rev?.type);
        const evaluation = sur !== null;
        const rec = progress.records[`${parkKey}/${i}`];
        const etat = i >= seen ? 0 : evaluation ? (rec?.meilleur ?? 1) : 1;
        const choix = evaluation ? [0, 1, 2, 3, 4] : [0, 1];
        return (
          <div key={i} className={styles.ligne}>
            <span className={styles.nom}>
              {i + 1} · {rev?.type ?? "leçon"}
            </span>
            {choix.map((l) => (
              <button
                key={l}
                type="button"
                className={styles.pastille}
                aria-pressed={etat === l}
                title={evaluation ? NOMS[l] : l ? "allumé" : "éteint"}
                style={l ? { background: evaluation ? LIGHTS[LUMIERES_10[l]].glass : "#ffd23f" } : undefined}
                onClick={() => debugFixerReverbere(parkKey, i, l, sur)}
              >
                {l ? "" : "∅"}
              </button>
            ))}
          </div>
        );
      })}
      <h4 style={{ marginTop: 10 }}>Examen du chapitre</h4>
      {(["doux", "sur10", "sur20"] as NiveauExamen[]).map((n) => (
        <div key={n} className={styles.ligne}>
          <span className={styles.nom}>{NIVEAUX[n].nom}</span>
          <select
            className={styles.select}
            value={levels[n] ?? ""}
            onChange={(e) => debugFixerExamen(chapterKey, n, e.target.value === "" ? null : Number(e.target.value))}
          >
            <option value="">—</option>
            {Array.from({ length: NIVEAUX[n].questions + 1 }, (_, k) => (
              <option key={k} value={k}>
                {k} / {NIVEAUX[n].questions}
              </option>
            ))}
          </select>
        </div>
      ))}
      <div className={styles.vide} style={{ marginTop: 6 }}>
        Éteindre un réverbère éteint les suivants. Les lueurs déjà gagnées restent.
      </div>
    </div>
  );
}

/**
 * Icônes flottantes du mode debug, montées une fois dans le layout : elles flottent au-dessus de
 * l'application sans rien y ajouter. Invisible (et sans effet) hors mode debug.
 */
export function DebugOverlay() {
  const actif = useDebug();
  const ctx = useDebugContexte();
  const parc = useDebugParcCourant();
  const [ouvert, setOuvert] = useState<Panneau>(null);
  const [score, setScore] = useState<number | null>(null);

  useEffect(installerCommandeDebug, []);

  if (!actif) return null;

  const toggle = (p: Exclude<Panneau, null>) => setOuvert((o) => (o === p ? null : p));
  const v = ctx?.valider;
  const val = Math.min(v?.max ?? 0, Math.max(v?.min ?? 0, score ?? v?.defaut ?? 0));

  return (
    <div className={styles.dock} data-debug>
      {ouvert === "reponse" && (
        <div className={styles.pop}>
          <h4>Réponse{ctx?.titre ? ` · ${ctx.titre}` : ""}</h4>
          {ctx?.reponse?.length ? ctx.reponse.map((l, i) => <p key={i}>{l}</p>) : <p className={styles.vide}>Pas de réponse attendue ici.</p>}
        </div>
      )}
      {ouvert === "scores" && parc && <Scores parkKey={parc.parkKey} chapterKey={parc.chapterKey} />}
      {ouvert === "valider" && v && (
        <div className={styles.pop}>
          <h4>Valider ce réverbère</h4>
          <div className={styles.score}>
            <input type="range" min={v.min} max={v.max} value={val} onChange={(e) => setScore(Number(e.target.value))} aria-label={`Score en ${v.unite}`} />
            <output>{val}</output>
          </div>
          <div className={styles.vide}>{v.unite}</div>
          <button
            type="button"
            className={styles.go}
            onClick={() => {
              setOuvert(null);
              v.fn(val);
            }}
          >
            Valider avec {val} {v.unite}
          </button>
        </div>
      )}
      <div className={styles.row}>
        <button type="button" className={styles.fab} aria-pressed={ouvert === "reponse"} onClick={() => toggle("reponse")} title="Voir la réponse">
          👁
        </button>
      </div>
      <button type="button" className={styles.fab} aria-pressed={ouvert === "valider"} disabled={!v} onClick={() => toggle("valider")} title="Valider le réverbère avec un score choisi">
        ✔
      </button>
      <button type="button" className={styles.fab} aria-pressed={ouvert === "scores"} disabled={!parc} onClick={() => toggle("scores")} title="Modifier ou annuler les scores du parc">
        🏅
      </button>
      <button type="button" className={styles.fab} disabled={!ctx?.passer} onClick={() => ctx?.passer?.()} title="Passer l'étape">
        ⏭
      </button>
      <button type="button" className={styles.fab} onClick={() => setDebug(false)} title="Quitter le mode debug">
        ✕
      </button>
    </div>
  );
}
