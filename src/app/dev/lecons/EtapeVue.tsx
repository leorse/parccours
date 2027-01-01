import { AMIS } from "@/components/lesson/characters";
import { GeoFigure, IllustrationView } from "@/components/lesson/illustrations";
import type { Ami, Etape, QuestionOuverte } from "@/components/lesson/types";
import { Rich } from "@/components/lesson/ui";
import { EXOS } from "@/lib/facto/engine";
import styles from "./lecons.module.css";

// Une étape mise à plat : tout ce que l'élève peut lire, bonnes réponses et messages d'erreur compris.

const NOMS: Record<Etape["k"], string> = {
  carte: "Carte",
  dialogue: "Dialogue",
  monologue: "Le prof fait le point",
  qcm: "QCM",
  trous: "Phrase à trous",
  ordre: "Remettre dans l'ordre",
  nombre: "Nombre à écrire",
  probleme: "Problème",
  saisie: "Mot à écrire",
  trace: "Tracé",
  calcul: "Calcul guidé",
  ouverte: "Question ouverte",
  bilan: "Bilan",
};

export const nomEtape = (e: Etape) => (e.k === "carte" ? `Carte · ${e.tag}` : e.k === "dialogue" && e.interactif ? "Dialogue interactif" : NOMS[e.k]);

function Ligne({ nom, texte }: { nom: string; texte?: string }) {
  if (!texte) return null;
  return (
    <p>
      <span className={styles.nom}>{nom}</span> <Rich text={texte} />
    </p>
  );
}

function Options({ options, bonne }: { options: { texte: string; pourquoi?: string }[]; bonne: number }) {
  return (
    <ul className={styles.options}>
      {options.map((o, i) => (
        <li key={i} className={i === bonne ? styles.juste : undefined}>
          <strong>
            {i === bonne ? "✓ " : "✗ "}
            <Rich text={o.texte} />
          </strong>
          {o.pourquoi && (
            <span>
              {" — "}
              <Rich text={o.pourquoi} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function Pieges({ pieges, nom = "Si l'élève répond" }: { pieges?: Record<string, string>; nom?: string }) {
  const liste = Object.entries(pieges ?? {});
  if (!liste.length) return null;
  return (
    <ul className={styles.options}>
      {liste.map(([v, message]) => (
        <li key={v}>
          {nom}{" "}
          <strong>
            <Rich text={v} />
          </strong>
          {" : "}
          <Rich text={message} />
        </li>
      ))}
    </ul>
  );
}

/** Question ouverte : ce que l'IA vérifie, et ce que l'élève lit ensuite. */
export function QuestionIAVue({ q }: { q: QuestionOuverte }) {
  return (
    <div className={styles.ia}>
      <p className={styles.question}>
        <span className={styles.badgeIA}>IA</span> <Rich text={q.question} />
      </p>
      <h4>Ce qui est attendu</h4>
      <ol>
        {q.criteres.map((c, i) => (
          <li key={i}>
            <strong>
              <Rich text={c.ok} />
            </strong>
            <br />
            Sinon, l&apos;élève lit : <Rich text={c.manque} />
            <br />
            <small>
              Mots-clés de secours, sans IA : <code>{c.re}</code>
            </small>
          </li>
        ))}
      </ol>
      <h4>Réponse modèle, montrée à l&apos;élève</h4>
      <p>
        <Rich text={q.suggestion} />
      </p>
    </div>
  );
}

export function EtapeVue({ e, ami }: { e: Etape; ami?: Ami }) {
  const prof = ami ? AMIS[ami].nom : "Le prof";
  switch (e.k) {
    case "carte":
      return (
        <>
          {e.titre && (
            <p className={styles.question}>
              <Rich text={e.titre} />
            </p>
          )}
          {!e.bulleApres && <Ligne nom={prof} texte={e.bulle} />}
          {e.corps.map((ill, i) => (
            <div key={i} className={styles.dessin}>
              <IllustrationView ill={ill} />
            </div>
          ))}
          {e.bulleApres && <Ligne nom={prof} texte={e.bulle} />}
        </>
      );
    case "dialogue":
      return (
        <>
          <p className={styles.question}>{e.titre}</p>
          {e.repliques.map((r, i) =>
            r.qui === "question" ? (
              <div key={i} className={styles.encart}>
                <Ligne nom="Question à l'élève" texte={r.texte} />
                <Options options={r.options.map((texte, k) => ({ texte, pourquoi: k === r.bonne ? r.ok : r.kos?.[k] || r.ko }))} bonne={r.bonne} />
              </div>
            ) : (
              <Ligne key={i} nom={r.qui === "prof" ? prof : "Gribouille"} texte={r.texte} />
            ),
          )}
        </>
      );
    case "monologue":
      return (
        <>
          {e.bulles.map((b, i) => (
            <Ligne key={i} nom={prof} texte={b} />
          ))}
          {e.suite && <QuestionIAVue q={e.suite} />}
        </>
      );
    case "ouverte":
      return <QuestionIAVue q={e} />;
    case "qcm":
      return (
        <>
          <p className={styles.question}>
            <Rich text={e.enonce} />
          </p>
          <Ligne nom="Contexte" texte={e.contexte} />
          <Ligne nom="Phrase" texte={e.phrase} />
          {e.figure && (
            <div className={styles.dessin}>
              <GeoFigure kind={e.figure} />
            </div>
          )}
          <Options options={e.options} bonne={e.bonne} />
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    case "trous":
      return (
        <>
          <p className={styles.question}>
            <Rich text={e.titre} />
          </p>
          <Ligne nom={prof} texte={e.bulle} />
          <Ligne nom="Contexte" texte={e.contexte} />
          <p>
            {e.phrase.map((s, i) => {
              const Trou = e.exposants?.includes(i) ? "sup" : "span";
              return (
                <span key={i}>
                  <Rich text={s} />
                  {i < e.attendus.length && (
                    <Trou className={styles.trou}>
                      <Rich text={e.attendus[i]} />
                    </Trou>
                  )}
                </span>
              );
            })}
          </p>
          <Ligne nom="Mots proposés" texte={e.mots.join(" · ")} />
          <Pieges pieges={e.pieges} nom="Si l'élève place" />
          <Ligne nom="Indice" texte={e.indice} />
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    case "ordre":
      return (
        <>
          <p className={styles.question}>
            <Rich text={e.titre} />
          </p>
          <ol>
            {e.ordre.map((id) => {
              const it = e.items.find((x) => x.id === id);
              return (
                <li key={id}>
                  <Rich text={it?.texte ?? id} />
                  {it?.date && <small> ({it.date})</small>}
                </li>
              );
            })}
          </ol>
          <Ligne nom="Indice" texte={e.indice} />
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    case "nombre": {
      const Trou = e.exposant ? "sup" : "span";
      return (
        <>
          <p className={styles.question}>
            <Rich text={e.titre} />
          </p>
          <Ligne nom="Contexte" texte={e.contexte} />
          <p>
            <Rich text={e.phrase[0]} />
            <Trou className={styles.trou}>{e.attendu}</Trou>
            <Rich text={e.phrase[1]} />
          </p>
          <Pieges pieges={e.pieges} />
          <Ligne nom="Indice" texte={e.indice} />
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    }
    case "probleme":
      return (
        <>
          <p className={styles.question}>
            <Rich text={e.titre} />
          </p>
          <p>
            <Rich text={e.enonce} />
          </p>
          <Ligne nom="Réponse" texte={`${e.base}^{${e.exposant}} = ${e.base ** e.exposant} ${e.unite}`} />
          <Pieges pieges={e.pieges} />
          <div className={styles.dessin}>
            <IllustrationView ill={e.dessin} />
          </div>
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    case "saisie":
      return (
        <>
          <Ligne nom="Contexte" texte={e.contexte} />
          <p>
            <Rich text={e.phrase[0]} /> <span className={styles.trou}>{e.attendu}</span> <Rich text={e.phrase[1]} />
          </p>
          <Pieges pieges={e.confusions} />
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    case "trace":
      return (
        <>
          <p className={styles.question}>Tracer la droite {e.mode === "par" ? "parallèle" : "perpendiculaire"} à (AB) passant par C</p>
          <Ligne nom="Explication" texte={e.explication} />
        </>
      );
    case "calcul": {
      const x = EXOS[e.exo];
      if (!x) return <p>Exercice introuvable : {e.exo}</p>;
      return (
        <>
          <p className={styles.question}>{x.titre}</p>
          <Ligne nom="Départ" texte={x.depart} />
          {x.jalons.map((j) => (
            <Ligne key={j.id} nom={j.obligatoire ? "Étape attendue" : "Étape facultative"} texte={j.texte} />
          ))}
          {x.indices.map((ind, i) => (
            <Ligne key={i} nom={`Indice ${i + 1}`} texte={ind} />
          ))}
        </>
      );
    }
    case "bilan":
      return (
        <ol>
          {e.points.map((p, i) => (
            <li key={i}>
              <Rich text={p} />
            </li>
          ))}
        </ol>
      );
  }
}

export { Options };
