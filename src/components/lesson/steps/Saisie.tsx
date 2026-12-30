"use client";

import { checkWord, normalize, type WordVerdict } from "@/lib/levenshtein";
import styles from "../lesson.module.css";
import { Prof, ProfDit, useProf } from "../prof";
import { useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { AnswerBanner, Button, Footer, Rich } from "../ui";
import { useChallenge } from "./challenge";
import { ChallengeTag } from "./Qcm";

type SaisieEtape = Extract<Etape, { k: "saisie" }>;

// Trouver le mot juste au clavier (clavier du système), sans IA :
// comparaison au mot attendu avec tolérance d'orthographe (cf. lib/levenshtein.ts).
export function Saisie({ e }: { e: SaisieEtape }) {
  const { next } = useStep();
  const { nom } = useProf();
  const [text, setText] = useStepState("text", "");
  const [hint, setHint] = useStepState("hint", false);
  const [last, setLast] = useStepState<WordVerdict | null>("last", null);
  const { verdict, solved, verify, retry, lueurs } = useChallenge();
  const want = normalize(e.attendu);

  function check() {
    if (!text.trim() || verdict) return;
    const v = checkWord(text, e.attendu, e.confusions);
    setLast(v);
    verify(v.k === "exact" || v.k === "presque");
  }

  const banner = (() => {
    if (!verdict || !last) return null;
    if (last.k === "exact") return { titre: "Bien vu !", texte: e.explication };
    if (last.k === "presque") return { titre: "Presque parfait !", texte: `Petite faute : on écrit « ${e.attendu} ». Je te la compte quand même !` };
    if (last.k === "confusion") return { titre: "Pas tout à fait…", texte: last.message };
    return { titre: "Pas tout à fait…", texte: `Ce n'est pas le mot attendu. Le mot a ${want.length} lettres et commence par « ${want[0]} ».` };
  })();

  return (
    <>
      <div className={styles.body}>
        <ChallengeTag label="Défi · au clavier" />
        <h2 className={styles.title}>Écris le mot juste</h2>
        <div className={styles.card}>
          <div className={styles.context}>
            <Rich text={e.contexte} />
          </div>
          <label className={styles.phrase} style={{ display: "block" }}>
            <Rich text={e.phrase[0]} />{" "}
            <input
              className={styles.typeInput}
              value={text}
              onChange={(ev) => setText(ev.target.value)}
              onKeyDown={(ev) => ev.key === "Enter" && check()}
              readOnly={!!verdict}
              data-state={verdict ?? undefined}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              aria-label="Le mot manquant"
              autoFocus
            />{" "}
            <Rich text={e.phrase[1]} />
          </label>
        </div>
        {!solved &&
          (hint ? (
            <ProfDit humeur="pensive">
              Le mot a <strong>{want.length} lettres</strong> et commence par « <strong>{want[0]}</strong> ».
            </ProfDit>
          ) : (
            <Button small variant="aide" className={styles.btnAide} onClick={() => setHint(true)}>
              <Prof humeur="pensive" size={26} /> Un indice, {nom} ?
            </Button>
          ))}
      </div>
      {banner ? (
        <AnswerBanner
          ok={verdict === "ok"}
          titre={banner.titre}
          lueurs={lueurs}
          texte={banner.texte}
          onAction={verdict === "ok" ? next : retry}
        />
      ) : (
        <Footer>
          <Button disabled={!text.trim()} onClick={check}>
            Vérifier
          </Button>
        </Footer>
      )}
    </>
  );
}
