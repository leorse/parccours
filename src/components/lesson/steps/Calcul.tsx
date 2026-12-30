"use client";

import { useMemo, useRef } from "react";
import { analyseFinale, checkStep, EXOS, isFactored, parse, render, type Ast, type Bilan, type StepCheck } from "@/lib/facto/engine";
import styles from "../lesson.module.css";
import { Prof, useProf } from "../prof";
import { useStep, useStepState } from "../stepContext";
import { Button, Footer, Icons, Tag } from "../ui";

// Calcul guidé ligne par ligne, piloté par le moteur lib/facto/engine.ts.
// Le champ a inputMode="none" : le clavier du téléphone ne recouvre pas le clavier mathématique ;
// sur ordinateur, on peut taper au clavier.

type Line = { src: string; check?: StepCheck };

const KEYS: { k: string; label?: string; alt?: boolean; aria?: string }[] = [
  { k: "7" }, { k: "8" }, { k: "9" }, { k: "(", alt: true }, { k: ")", alt: true }, { k: "⌫", aria: "Effacer le caractère" },
  { k: "4" }, { k: "5" }, { k: "6" }, { k: "[", alt: true }, { k: "]", alt: true }, { k: "×", alt: true, aria: "fois" },
  { k: "1" }, { k: "2" }, { k: "3" }, { k: "+", alt: true }, { k: "−", alt: true, aria: "moins" }, { k: "²", alt: true, aria: "au carré" },
  { k: "0" }, { k: "x", alt: true }, { k: "x²", alt: true, aria: "x au carré" }, { k: "◀", aria: "Curseur à gauche" }, { k: "▶", aria: "Curseur à droite" }, { k: "C", aria: "Tout effacer" },
];

const ast = (src: string): Ast => {
  const r = parse(src);
  if (!r.ok) throw new Error(r.error);
  return r.ast;
};

export function Calcul({ exoId }: { exoId: string }) {
  const { next, result } = useStep();
  const { nom } = useProf();
  const exo = EXOS[exoId];
  const [lines, setLines] = useStepState<Line[]>("lines", () => [{ src: exo.depart }]);
  const [input, setInput] = useStepState("input", "");
  const [notice, setNotice] = useStepState<{ k: "error" | "hint"; texte: string } | null>("notice", null);
  const [hints, setHints] = useStepState("hints", 0);
  const [refused, setRefused] = useStepState("refused", 0);
  const [bilan, setBilan] = useStepState<Bilan | null>("bilan", null);
  const [done, setDone] = useStepState("done", false);
  const inputRef = useRef<HTMLInputElement>(null);

  const parsed = useMemo(() => (input.trim() ? parse(input) : null), [input]);

  function finish(ls: Line[]) {
    const b = analyseFinale(
      ls.map((l) => ast(l.src)),
      exo.jalons,
    );
    if (refused > 0) b.points.push({ ok: false, texte: `Essais refusés : ${refused}.` });
    setBilan(b);
    if (b.etat === "ok" && !done) {
      setDone(true);
      result({ lueurs: 10, firstTry: refused === 0 });
    }
  }

  function verifier() {
    if (!parsed) return;
    if (!parsed.ok) return;
    const prev = ast(lines[lines.length - 1].src);
    const check = checkStep(prev, parsed.ast);
    if (!check.ok) {
      setRefused(refused + 1);
      setNotice({ k: "error", texte: check.note ?? "Cette ligne n'est pas égale à la précédente." });
      return;
    }
    const ls = [...lines, { src: input, check }];
    setLines(ls);
    setInput("");
    setNotice(null);
    if (isFactored(parsed.ast)) finish(ls);
  }

  function indice() {
    const n = Math.min(hints, 2);
    setNotice({ k: "hint", texte: exo.indices[n] });
    setHints(Math.min(3, hints + 1));
  }

  function key(k: string) {
    const el = inputRef.current;
    const start = el?.selectionStart ?? input.length;
    const end = el?.selectionEnd ?? input.length;
    let value = input;
    let caret = start;
    if (k === "⌫") {
      if (start === end && start > 0) {
        value = input.slice(0, start - 1) + input.slice(end);
        caret = start - 1;
      } else {
        value = input.slice(0, start) + input.slice(end);
      }
    } else if (k === "C") {
      value = "";
      caret = 0;
    } else if (k === "◀") {
      caret = Math.max(0, start - 1);
    } else if (k === "▶") {
      caret = Math.min(input.length, end + 1);
    } else {
      const ins = k === "×" ? "×" : k === "−" ? "-" : k;
      value = input.slice(0, start) + ins + input.slice(end);
      caret = start + ins.length;
    }
    setInput(value);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(caret, caret);
    });
  }

  const ruleClass = (c?: StepCheck) => (!c ? "" : c.niveau === "ok" ? "" : c.niveau === "warn" ? styles.ruleWarn : styles.ruleInfo);

  const bilanView = bilan && (
    <div className={styles.card} style={bilan.etat === "ok" ? { background: "#d7efe6", borderColor: "#2c6b55", boxShadow: "0 4px 0 #2c6b55" } : bilan.etat === "partial" ? { background: "#fff6c8" } : { background: "#fde3cf", borderColor: "#b4541a", boxShadow: "0 4px 0 #b4541a" }} role="status">
      <div className={styles.bubbleRow} style={{ marginBottom: 8 }}>
        <Prof humeur={bilan.etat === "ok" ? "ravie" : bilan.etat === "partial" ? "pensive" : "oups"} size={40} />
        <strong style={{ fontFamily: "var(--font-fredoka)", fontSize: 19, flex: 1, color: bilan.etat === "ok" ? "#2c6b55" : undefined }}>
          {bilan.etat === "ok" ? "Bravo, c'est factorisé\u00a0!" : bilan.etat === "partial" ? "Résultat juste, détaille davantage" : "Pas encore terminé"}
        </strong>
        {bilan.etat === "ok" && <span className={styles.lueurs}>+10 lueurs</span>}
      </div>
      <ul className={styles.checks}>
        {bilan.points.map((p) => (
          <li key={p.texte}>
            {p.ok ? Icons.check : Icons.warn}
            <span>{p.texte}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div className={styles.body}>
        <div className={styles.tagRow} style={{ justifyContent: "space-between" }}>
          <Tag icon="steps">Calcul guidé</Tag>
          <span className={styles.muted} style={{ fontFamily: "var(--font-nunito)", fontSize: 12, whiteSpace: "normal", textAlign: "right" }}>
            {exo.badge}
          </span>
        </div>
        <h2 className={styles.title} style={{ fontSize: 20 }}>
          {exo.titre}
        </h2>
        <div className={styles.card}>
          <div className={styles.calcLines}>
            {lines.map((l, i) => (
              <div key={i} className={styles.calcLine}>
                <span className={styles.eq}>{i === 0 ? "A =" : "="}</span>
                <span>{render(ast(l.src))}</span>
                {i === lines.length - 1 && i > 0 && !bilan ? (
                  <button
                    type="button"
                    className={`${styles.btn} ${styles.btnLight} ${styles.btnSmall}`}
                    style={{ minHeight: 36, fontSize: 13 }}
                    onClick={() => {
                      setLines(lines.slice(0, -1));
                      setNotice(null);
                    }}
                  >
                    effacer
                  </button>
                ) : (
                  <span />
                )}
                {l.check && <span className={`${styles.rule} ${ruleClass(l.check)}`}>{l.check.regle}</span>}
              </div>
            ))}
          </div>
        </div>
        {bilan ? (
          bilanView
        ) : (
          <>
            <label className={styles.calcInput}>
              <span className={styles.eq} style={{ textAlign: "right", color: "var(--soft)" }}>
                =
              </span>
              <input
                ref={inputRef}
                value={input}
                inputMode="none"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Ligne suivante du calcul"
                onChange={(ev) => setInput(ev.target.value)}
                onKeyDown={(ev) => ev.key === "Enter" && verifier()}
              />
            </label>
            {parsed && (parsed.ok ? <div className={styles.preview}>Aperçu : {render(parsed.ast)}</div> : <div className={styles.parseError}>{parsed.error}</div>)}
            {notice && (
              <div className={`${styles.notice} ${notice.k === "hint" ? styles.noticeHint : ""}`} role="status">
                <Prof humeur={notice.k === "hint" ? "pensive" : "oups"} size={44} />
                <div>
                  <strong>{notice.k === "hint" ? `Indice ${Math.min(hints, 3)}/3` : "Étape fausse"}</strong>
                  <div>{notice.texte}</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {bilan ? (
        <Footer>
          {bilan.etat === "ok" ? (
            <Button variant="ok" onClick={next}>
              Continuer
            </Button>
          ) : bilan.etat === "partial" ? (
            <Button
              onClick={() => {
                setLines([{ src: exo.depart }]);
                setBilan(null);
              }}
            >
              Recommencer en détaillant
            </Button>
          ) : (
            <Button onClick={() => setBilan(null)}>Continuer à chercher</Button>
          )}
        </Footer>
      ) : (
        <div className={styles.mathPad}>
          <div className={styles.padTop}>
            <Button small variant="aide" onClick={indice} disabled={hints >= 3 && notice?.k === "hint"} ariaLabel={`Un indice de ${nom}`}>
              <Prof humeur="pensive" size={24} /> Indice
            </Button>
            <Button small variant="light" onClick={() => finish(lines)}>
              J&apos;ai fini
            </Button>
            <Button small onClick={verifier} disabled={!parsed?.ok}>
              Vérifier
            </Button>
          </div>
          <div className={styles.keys}>
            {KEYS.map(({ k, alt, aria }) => (
              <button key={k} type="button" className={`${styles.key} ${alt ? styles.keyAlt : ""}`} onClick={() => key(k)} aria-label={aria ?? k}>
                {k === "⌫" ? Icons.backspace : k}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
