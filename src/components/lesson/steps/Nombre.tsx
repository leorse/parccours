"use client";

import { corriger, lireNombre } from "../../evaluation/reponses";
import styles from "../lesson.module.css";
import { Lumi } from "../characters";
import { useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { AnswerBanner, Button, Footer, LumiSays, Rich } from "../ui";
import { useChallenge } from "./challenge";
import { PhraseNombre } from "./champs";
import { ChallengeTag } from "./Qcm";

type NombreEtape = Extract<Etape, { k: "nombre" }>;

export function Nombre({ e }: { e: NombreEtape }) {
  const { next } = useStep();
  const [text, setText] = useStepState("text", "");
  const [hint, setHint] = useStepState("hint", false);
  const { verdict, solved, verify, retry, lueurs } = useChallenge();
  const saisi = lireNombre(text);

  function check() {
    if (saisi !== null && !verdict) verify(corriger(e, [text]));
  }

  return (
    <>
      <div className={styles.body}>
        <ChallengeTag label={e.tag} />
        <h2 className={styles.title}>
          <Rich text={e.titre} />
        </h2>
        <div className={styles.card}>
          {e.contexte && (
            <div className={styles.context}>
              <Rich text={e.contexte} />
            </div>
          )}
          <PhraseNombre phrase={e.phrase} exposant={e.exposant} value={text} onChange={setText} etat={verdict ?? undefined} fige={!!verdict} onEnter={check} />
        </div>
        {!solved &&
          e.indice &&
          (hint ? (
            <LumiSays humeur="pensive">
              <Rich text={e.indice} />
            </LumiSays>
          ) : (
            <Button small variant="lumi" className={styles.btnLumi} onClick={() => setHint(true)}>
              <Lumi humeur="pensive" size={26} halo={false} /> Un indice, Lumi ?
            </Button>
          ))}
      </div>
      {verdict ? (
        <AnswerBanner ok={verdict === "ok"} lueurs={lueurs} texte={verdict === "ok" ? e.explication : e.pieges?.[saisi ?? -1] ?? "Ce n'est pas le bon nombre. Reprends la multiplication pas à pas."} onAction={verdict === "ok" ? next : retry} />
      ) : (
        <Footer>
          <Button disabled={saisi === null} onClick={check}>
            Vérifier
          </Button>
        </Footer>
      )}
    </>
  );
}
