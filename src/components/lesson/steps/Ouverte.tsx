"use client";

import { useEffect, useRef, useState } from "react";
import { appelerIA } from "@/lib/cleApi";
import styles from "../lesson.module.css";
import { Prof, ProfDit, useProf } from "../prof";
import { useStep, useStepState } from "../stepContext";
import type { QuestionOuverte } from "../types";
import { Button, Footer, Icons, LanternIcon, Rich, Tag } from "../ui";

const MAX = 200;

export type Analyse = { score: number; /** La réponse contient une erreur : 1 lueur au plus. */ erreur: boolean; criteres: { ok: boolean; texte: string }[]; verdict: string; suggestion: string; source: "ia" | "local" };

const ERREUR = "Attention, il y a une erreur dans ta réponse. Compare avec la mienne.";
const VERDICTS = ["On y retourne ensemble ?", "C'est un bon début !", "Tu as compris l'idée !", "Parfait !"];

function build(q: QuestionOuverte, oks: boolean[], erreur: boolean, source: Analyse["source"]): Analyse {
  const score = Math.min(oks.filter(Boolean).length, erreur ? 1 : 3);
  return {
    score,
    erreur,
    criteres: q.criteres.map((c, i) => ({ ok: oks[i], texte: oks[i] ? c.ok : c.manque })),
    verdict: erreur ? ERREUR : VERDICTS[score],
    suggestion: q.suggestion,
    source,
  };
}

/** Point acquis dans une évaluation : 2 critères sur 3, dont le raisonnement (le premier), et aucune erreur. */
export const reussie = (a: Analyse) => !a.erreur && a.score >= 2 && a.criteres[0].ok;

/** Repli sans IA : critères testés par mots-clés. */
function analyseLocale(q: QuestionOuverte, answer: string): Analyse {
  const text = answer.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  // « 5 × 5 × 5, et non 5 + 5 + 5 » est juste : on retire ce que l'élève nie.
  const affirme = text.replace(/\b(et non|au lieu de|pas|jamais|ni)\b[^.;:!?]*/g, " ");
  return build(
    q,
    q.criteres.map((c) => new RegExp(c.re, "i").test(text)),
    !!q.erreur && new RegExp(q.erreur, "i").test(affirme),
    "local",
  );
}

/**
 * Analyse par l'IA (route /api/analyse). Le modèle ne renvoie que des booléens par critère :
 * l'élève ne voit jamais de texte libre non contrôlé (verdict, critères et reformulation sont fixes).
 * Sans clé API dans les Réglages, ou si l'appel échoue : analyse par mots-clés.
 */
export async function analyser(q: QuestionOuverte, answer: string): Promise<Analyse> {
  try {
    const res = await appelerIA("/api/analyse", {
      question: q.question,
      criteres: q.criteres.map((c) => c.ok),
      suggestion: q.suggestion,
      reponse: answer.slice(0, MAX),
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as { criteres?: unknown; erreur?: unknown };
    const oks = data.criteres;
    if (!Array.isArray(oks) || oks.length !== q.criteres.length || !oks.every((b) => typeof b === "boolean")) throw new Error("format");
    return build(q, oks as boolean[], data.erreur === true, "ia");
  } catch {
    return analyseLocale(q, answer);
  }
}

type SpeechRec = { lang: string; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; start: () => void; stop: () => void };

function speechRecognition(): (new () => SpeechRec) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Question ouverte analysée par l'IA, au nom du prof de la leçon.
 * @param onBack retour à l'étape d'avant à l'intérieur de l'étape (monologue), si fourni.
 */
export function Ouverte({ q, prefix = "ouverte" }: { q: QuestionOuverte; prefix?: string }) {
  const { next, result } = useStep();
  const { ami, nom } = useProf();
  const [text, setText] = useStepState(`${prefix}:text`, "");
  const [analyse, setAnalyse] = useStepState<Analyse | null>(`${prefix}:analyse`, null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRec | null>(null);
  const [canDictate, setCanDictate] = useState(false);

  useEffect(() => {
    setCanDictate(!!speechRecognition());
    return () => recRef.current?.stop();
  }, []);

  async function send() {
    setLoading(true);
    const a = await analyser(q, text);
    setLoading(false);
    setAnalyse(a);
    result({ lueurs: a.score, firstTry: a.score === 3 });
  }

  function dictate() {
    const Rec = speechRecognition();
    if (!Rec) return;
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const rec = new Rec();
    rec.lang = "fr-FR";
    rec.interimResults = false;
    rec.onresult = (ev) => {
      const said = Array.from(ev.results)
        .map((r) => r[0].transcript)
        .join(" ");
      setText((t) => `${t ? `${t} ` : ""}${said}`.slice(0, MAX));
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  }

  if (analyse) {
    return (
      <>
        <div className={styles.body}>
          <Tag icon="bulb">Question ouverte</Tag>
          <div className={styles.quote}>« {text} »</div>
          <div className={styles.card} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className={styles.bubbleRow}>
              <Prof humeur={analyse.score >= 2 ? "ravie" : analyse.score === 1 ? "contente" : "pensive"} size={40} />
              <strong style={{ fontFamily: "var(--font-fredoka)", fontSize: 19 }}>{analyse.verdict}</strong>
            </div>
            <div className={styles.bubbleRow} style={{ gap: 4 }}>
              {[0, 1, 2].map((i) => (
                <LanternIcon key={i} glass="#fff1a8" lit={i < analyse.score} size={22} />
              ))}
              <span className={styles.sectionLabel} style={{ marginLeft: 8 }}>
                Lueurs gagnées
              </span>
            </div>
            <ul className={styles.checks}>
              {analyse.criteres.map((c) => (
                <li key={c.texte}>
                  {c.ok ? Icons.check : Icons.warn}
                  <span>
                    <Rich text={c.texte} />
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.propose}>
              <div className={styles.sectionLabel}>{nom} te propose</div>
              <div>
                <Rich text={analyse.suggestion} />
              </div>
            </div>
          </div>
          <p className={styles.disclaimer}>
            Réponse analysée par {nom} (IA){analyse.source === "local" ? ", en mode hors ligne" : ""}. Elle peut se tromper : en cas de doute, demande à ton prof.
          </p>
        </div>
        <Footer>
          <Button onClick={next}>Continuer</Button>
          <button type="button" className={styles.link} onClick={() => setAnalyse(null)}>
            Modifier ma réponse
          </button>
        </Footer>
      </>
    );
  }

  return (
    <>
      <div className={styles.body}>
        <Tag icon="bulb">Question ouverte</Tag>
        <h2 className={styles.title}>
          <Rich text={q.question} />
        </h2>
        <ProfDit>{ami ? "Explique avec tes mots, comme si tu parlais à Gribouille." : "Explique-moi avec tes mots."} Pas besoin d&apos;une phrase parfaite !</ProfDit>
        <label className={`${styles.card} ${styles.answerBox}`}>
          <span className={styles.sectionLabel}>Ta réponse</span>
          <textarea value={text} maxLength={MAX} onChange={(ev) => setText(ev.target.value)} disabled={loading} aria-label="Ta réponse" />
          <span className={styles.answerFoot}>
            {canDictate ? (
              <Button small variant="light" onClick={dictate} ariaLabel={listening ? "Arrêter la dictée" : "Dicter ma réponse"}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {Icons.mic} {listening ? "J'écoute…" : "Dicter"}
                </span>
              </Button>
            ) : (
              <span />
            )}
            <span className={styles.muted}>
              {text.length} / {MAX}
            </span>
          </span>
        </label>
        {loading && (
          <div className={styles.empty} style={{ minHeight: 0, flex: "none" }} role="status">
            <span>{nom} lit ta réponse…</span>
            <span className={styles.dots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>
        )}
      </div>
      <Footer>
        <Button disabled={text.trim().length < 3 || loading} onClick={send}>
          Envoyer à {nom}
        </Button>
      </Footer>
    </>
  );
}
