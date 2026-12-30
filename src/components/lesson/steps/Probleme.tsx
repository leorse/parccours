"use client";

import { corriger, lireNombre } from "../../evaluation/reponses";
import { IllustrationView } from "../illustrations";
import styles from "../lesson.module.css";
import { Prof, ProfDit, useProf } from "../prof";
import { useStep, useStepState } from "../stepContext";
import type { Etape } from "../types";
import { AnswerBanner, Button, Footer, Rich } from "../ui";
import { useChallenge } from "./challenge";
import { ChampsPuissance } from "./champs";
import { ChallengeTag } from "./Qcm";

type ProblemeEtape = Extract<Etape, { k: "probleme" }>;

const AIDES = (nom: string) => [`Un dessin, ${nom} ?`, "Encore un coup de main ?", "Montre-moi la solution"];

// Écrire la puissance puis la calculer. Aide en trois paliers : dessin, multiplication à compléter, solution.
export function Probleme({ e }: { e: ProblemeEtape }) {
  const { next } = useStep();
  const { nom } = useProf();
  const [value, setValue] = useStepState<string[]>("value", ["", "", ""]);
  const [aide, setAide] = useStepState("aide", 0);
  // Une fois la solution montrée, le défi ne rapporte plus de lueurs.
  const { verdict, solved, verify, retry, lueurs } = useChallenge(aide >= 3 ? 0 : 10);
  const complet = value.every((v) => lireNombre(v) !== null);
  const [base, exp, res] = value.map(lireNombre);
  const total = e.base ** e.exposant;

  function message() {
    if (res !== null && e.pieges[res]) return e.pieges[res];
    if (base === e.exposant && exp === e.base) return "Tu as échangé la base et l'exposant.";
    if (res === total) return "Le résultat est bon, mais la puissance doit raconter l'histoire : quel nombre est répété, et combien de fois ?";
    if (base === e.base && exp === e.exposant) return "La puissance est juste ! Reprends le calcul pas à pas.";
    return "Cherche d'abord le nombre qu'on répète, puis combien de fois.";
  }

  const etats = verdict ? ([base === e.base, exp === e.exposant, res === total].map((ok) => (ok ? "ok" : "ko")) as ("ok" | "ko")[]) : undefined;

  return (
    <>
      <div className={styles.body}>
        <ChallengeTag label={e.tag} />
        <h2 className={styles.title}>{e.titre}</h2>
        <div className={styles.card}>
          <Rich text={e.enonce} />
        </div>
        <div className={styles.card}>
          <div className={styles.context}>Écris la puissance, puis calcule-la</div>
          <ChampsPuissance value={value} onChange={setValue} unite={e.unite} etats={etats} fige={!!verdict} />
        </div>
        {aide >= 1 && <IllustrationView ill={e.dessin} />}
        {aide >= 2 && (
          <ProfDit humeur="pensive">
            Complète : {Array(e.exposant).fill("▢").join(" × ")}. Quel nombre va dans chaque case ?
          </ProfDit>
        )}
        {aide >= 3 && (
          <ProfDit>
            <Rich text={e.explication} />
          </ProfDit>
        )}
        {!solved && aide < 3 && (
          <Button small variant="aide" className={styles.btnAide} onClick={() => setAide(aide + 1)}>
            <Prof humeur="pensive" size={26} /> {AIDES(nom)[aide]}
          </Button>
        )}
      </div>
      {verdict ? (
        <AnswerBanner ok={verdict === "ok"} lueurs={lueurs} texte={verdict === "ok" ? e.explication : message()} onAction={verdict === "ok" ? next : retry} />
      ) : (
        <Footer>
          <Button disabled={!complet} onClick={() => verify(corriger(e, value))}>
            Vérifier
          </Button>
        </Footer>
      )}
    </>
  );
}
