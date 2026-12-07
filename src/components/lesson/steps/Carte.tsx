"use client";

import styles from "../lesson.module.css";
import { Lumi } from "../characters";
import { IllustrationView } from "../illustrations";
import { useStep } from "../stepContext";
import type { Etape } from "../types";
import { Button, Footer, LumiSays, Rich, Tag, type TagIcon } from "../ui";

type CarteEtape = Extract<Etape, { k: "carte" }>;

const ICONS: Record<CarteEtape["tag"], TagIcon> = {
  NOTION: "bulb",
  EXEMPLE: "eye",
  MÉTHODE: "steps",
  FRISE: "steps",
  MÉMOIRE: "candle",
};

export function Carte({ e }: { e: CarteEtape }) {
  const { next, sobre } = useStep();
  const bubble = e.lumi ? (
    <LumiSays humeur={e.tag === "EXEMPLE" && e.lumiApres ? "oups" : "contente"}>
      <Rich text={e.lumi} />
    </LumiSays>
  ) : null;
  return (
    <>
      <div className={styles.body}>
        <Tag icon={ICONS[e.tag]}>{e.tag === "MÉMOIRE" ? "Moment de mémoire" : e.tag}</Tag>
        {e.titre && <h2 className={styles.title}>
            <Rich text={e.titre} />
          </h2>}
        {sobre && (
          <div className={styles.sobreNote}>
            <Lumi humeur="calme" size={36} halo={false} />
            <span>On prend le temps de lire. Ici, pas de jeu ni de points.</span>
          </div>
        )}
        {!sobre && !e.lumiApres && bubble}
        {e.corps.map((ill, i) => (
          <IllustrationView key={i} ill={ill} />
        ))}
        {!sobre && e.lumiApres && bubble}
      </div>
      <Footer>
        <Button onClick={next}>Continuer</Button>
      </Footer>
    </>
  );
}
