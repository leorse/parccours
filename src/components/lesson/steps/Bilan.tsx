"use client";

import styles from "../lesson.module.css";
import { ParkScene } from "../scenes";
import { useStep } from "../stepContext";
import type { Etape } from "../types";
import { Button, Footer, Rich } from "../ui";

type BilanEtape = Extract<Etape, { k: "bilan" }>;

export function Bilan({ e, total, tuile, discret }: { e: BilanEtape; total: number; tuile: string; discret: boolean }) {
  const { ground, finish, totals } = useStep();
  const t = totals();
  return (
    <>
      <div className={styles.body}>
        <div className={styles.scene}>
          <ParkScene ground={ground} lit humeur={discret ? "contente" : "ravie"} />
          <span className={styles.sceneLabel}>{discret ? "Réverbère allumé" : "Réverbère allumé !"}</span>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            {total}/{total}
            <small>étapes</small>
          </div>
          <div className={styles.stat}>
            {t.reussis}/{t.defis}
            <small>{tuile}</small>
          </div>
          <div className={styles.stat}>
            +{t.lueurs}
            <small>lueurs</small>
          </div>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>À retenir</h3>
          <ol className={styles.points}>
            {e.points.map((p, i) => (
              <li key={i}>
                <span className={styles.num}>{i + 1}</span>
                <span>
                  <Rich text={p} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Footer>
        <Button onClick={finish}>Retour au parc</Button>
      </Footer>
    </>
  );
}
