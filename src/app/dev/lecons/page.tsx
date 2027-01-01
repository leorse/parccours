"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Evaluation } from "@/components/evaluation/Evaluation";
import { estEvaluation } from "@/components/evaluation/lueurs";
import { ExamFlow } from "@/components/exam/ExamFlow";
import { AMIS } from "@/components/lesson/characters";
import { LessonScreen } from "@/components/lesson/LessonScreen";
import lecon from "@/components/lesson/lesson.module.css";
import { NotionLesson } from "@/components/lesson/notion/NotionLesson";
import { choisir, construire, nouvelleGraine } from "@/components/lesson/notion/tirage";
import { ProfContext } from "@/components/lesson/prof";
import { lessonVars } from "@/components/lesson/tokens";
import type { QuestionOuverte } from "@/components/lesson/types";
import { Rich } from "@/components/lesson/ui";
import { SUBJECTS, YEARS } from "@/components/subjects/data";
import { ITEMS, nbIA, questionsIA, TYPES, type Item, type TypeItem } from "./catalogue";
import { EtapeVue, nomEtape, Options, QuestionIAVue } from "./EtapeVue";
import styles from "./lecons.module.css";

// Relecture des contenus, sans passer par le parc : tout ce qui est rédigé, filtré par matière,
// année, cours et type, puis mis à plat avec les réponses. « Jouer » ouvre le vrai écran de l'élève.
// /dev/lecons?r=<identifiant de l'item>  ou  ?vue=ia

type Filtres = { matiere: string; annee: string; cours: string; type: string };
const TOUT: Filtres = { matiere: "", annee: "", cours: "", type: "" };

const uniques = <T,>(liste: T[]) => [...new Set(liste)];

export default function LeconsPreview() {
  const [vue, setVue] = useState<"lecons" | "ia">("lecons");
  const [filtres, setFiltres] = useState<Filtres>(TOUT);
  const [id, setId] = useState<string | null>(null);
  const [joue, setJoue] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    // Lecture unique de l'URL au chargement (pas de window côté serveur).
    const r = q.get("r");
    if (r && ITEMS.some((it) => it.id === r)) setId(r);
    if (q.get("vue") === "ia") setVue("ia");
  }, []);

  function aller(nextVue: typeof vue, nextId: string | null) {
    setVue(nextVue);
    setId(nextId);
    const q = new URLSearchParams();
    if (nextVue === "ia") q.set("vue", "ia");
    if (nextId) q.set("r", nextId);
    window.history.replaceState(null, "", q.size ? `?${q}` : window.location.pathname);
  }

  const garde = (it: Item, f: Filtres) => (!f.matiere || it.matiere === f.matiere) && (!f.annee || it.annee === f.annee) && (!f.cours || it.cours === f.cours) && (!f.type || it.type === f.type);
  const visibles = ITEMS.filter((it) => garde(it, filtres));
  const ia = useMemo(() => ITEMS.flatMap(questionsIA), []);
  const iaVisibles = ia.filter((x) => garde(x.item, filtres));
  const item = ITEMS.find((it) => it.id === id) ?? null;

  /** Changer un filtre retire ceux, plus précis, qui ne donneraient plus rien. */
  function filtrer(patch: Partial<Filtres>) {
    const f = { ...filtres, ...patch };
    for (const k of ["type", "cours", "annee"] as const) if (!(k in patch) && !ITEMS.some((it) => garde(it, f))) f[k] = "";
    setFiltres(f);
    if (item && !garde(item, f)) aller(vue, null);
  }

  if (item && joue) return <Ecran item={item} onExit={() => setJoue(false)} />;

  const sansCours = ITEMS.filter((it) => garde(it, { ...filtres, cours: "", type: "" }));
  const sansType = ITEMS.filter((it) => garde(it, { ...filtres, type: "" }));
  const cours = new Map(sansCours.map((it) => [it.cours, `${it.annee} · ${it.coursNom}`]));
  const position = visibles.findIndex((it) => it.id === id);

  return (
    <main className={styles.page}>
      <header className={styles.tete}>
        <h1>Relecture des contenus</h1>
        <div className={styles.onglets} role="group" aria-label="Vue">
          <button type="button" aria-pressed={vue === "lecons"} onClick={() => aller("lecons", id)}>
            Leçons ({visibles.length})
          </button>
          <button type="button" aria-pressed={vue === "ia"} onClick={() => aller("ia", id)}>
            Questions IA ({iaVisibles.length})
          </button>
        </div>
        <div className={styles.filtres}>
          <Choix nom="Matière" value={filtres.matiere} onChange={(matiere) => filtrer({ matiere })} options={SUBJECTS.filter((s) => ITEMS.some((it) => it.matiere === s.id)).map((s) => [s.id, s.name])} />
          <Choix nom="Année" value={filtres.annee} onChange={(annee) => filtrer({ annee })} options={YEARS.filter((y) => ITEMS.some((it) => it.annee === y && (!filtres.matiere || it.matiere === filtres.matiere))).map((y) => [y, y])} />
          <Choix nom="Cours" value={filtres.cours} onChange={(c) => filtrer({ cours: c })} options={[...cours]} />
          <Choix nom="Type" value={filtres.type} onChange={(type) => filtrer({ type })} options={(Object.keys(TYPES) as TypeItem[]).filter((t) => sansType.some((it) => it.type === t)).map((t) => [t, TYPES[t]])} />
        </div>
      </header>

      {vue === "ia" ? (
        <section className={styles.listeIA}>
          <p className={styles.note}>
            L&apos;IA dit seulement, pour chaque critère, s&apos;il est rempli. Dans une leçon, chaque critère rempli rapporte une lueur ; dans un DM ou un contrôle, le point est acquis à partir de 2 critères. Quand les valeurs
            d&apos;une question sont tirées au sort, une variante est affichée et les autres sont repliées dessous.
          </p>
          {iaVisibles.length === 0 && <p>Aucune question IA avec ces filtres.</p>}
          {iaVisibles.map((x, i) => (
            <article key={i} className={styles.carte}>
              <div className={styles.carteTete}>
                <span>
                  {TYPES[x.item.type]} · {x.item.groupe} · {x.item.titre} · étape {x.etape}
                  {x.gabarit && ` · tirage ${x.gabarit}`}
                </span>
                <button type="button" className={styles.bouton} onClick={() => aller("lecons", x.item.id)}>
                  Voir la leçon
                </button>
              </div>
              <QuestionIAVue q={x.variantes[0]} />
              {x.variantes.length > 1 && <Variantes liste={x.variantes.slice(1)} />}
            </article>
          ))}
        </section>
      ) : (
        <div className={styles.colonnes} data-detail={!!item}>
          <nav className={styles.liste} aria-label="Contenus">
            {visibles.length === 0 && <p>Rien avec ces filtres.</p>}
            {uniques(visibles.map((it) => it.groupe)).map((g) => (
              <section key={g}>
                <h2>
                  <Rich text={g} />
                </h2>
                {visibles
                  .filter((it) => it.groupe === g)
                  .map((it) => (
                    <button key={it.id} type="button" aria-current={it.id === id} onClick={() => aller("lecons", it.id)}>
                      <span>
                        {it.numero}. <Rich text={it.titre} />
                      </span>
                      <small>
                        {TYPES[it.type]}
                        {nbIA(it) > 0 && <b className={styles.badgeIA}>IA</b>}
                      </small>
                    </button>
                  ))}
              </section>
            ))}
          </nav>
          {item ? (
            <Detail
              key={item.id}
              item={item}
              position={`${position + 1} / ${visibles.length}`}
              avant={visibles[position - 1]}
              apres={visibles[position + 1]}
              onAller={(nextId) => aller("lecons", nextId)}
              onJouer={() => setJoue(true)}
            />
          ) : (
            <p className={styles.vide}>Choisis un contenu dans la liste.</p>
          )}
        </div>
      )}
    </main>
  );
}

/** Les autres tirages d'une même question, rendus seulement une fois dépliés (il peut y en avoir des dizaines). */
function Variantes({ liste }: { liste: QuestionOuverte[] }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <details onToggle={(e) => setOuvert(e.currentTarget.open)}>
      <summary className={styles.resume}>
        {liste.length} autre{liste.length > 1 ? "s" : ""} variante{liste.length > 1 ? "s" : ""}
      </summary>
      {ouvert &&
        liste.map((q) => (
          <div key={q.question} className={styles.encart}>
            <QuestionIAVue q={q} />
          </div>
        ))}
    </details>
  );
}

function Choix({ nom, value, options, onChange }: { nom: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <label>
      {nom}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Tout</option>
        {options.map(([v, texte]) => (
          <option key={v} value={v}>
            {texte}
          </option>
        ))}
      </select>
    </label>
  );
}

type DetailProps = { item: Item; position: string; avant?: Item; apres?: Item; onAller: (id: string | null) => void; onJouer: () => void };

function Detail({ item, position, avant, apres, onAller, onJouer }: DetailProps) {
  const [graine, setGraine] = useState(1);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "start" });
  }, []);
  const { cles, etapes } = useMemo(() => {
    const tirees = choisir(item.sources, graine, {});
    return { cles: tirees, etapes: construire(item.sources, graine, tirees) ?? [] };
  }, [item, graine]);
  const tire = item.sources.some((s) => s.source === "genere");
  const passer = (
    <div className={styles.passer}>
      <button type="button" className={styles.bouton} disabled={!avant} onClick={() => avant && onAller(avant.id)}>
        ← Précédent
      </button>
      <span>{position}</span>
      <button type="button" className={styles.bouton} disabled={!apres} onClick={() => apres && onAller(apres.id)}>
        Suivant →
      </button>
    </div>
  );

  return (
    <ProfContext.Provider value={item.ami ?? null}>
      {/* Racine des leçons, remise dans le flux : les dessins et les exposants y trouvent leurs styles. */}
      <article ref={ref} className={`${lecon.root} ${styles.detail}`} style={{ ...lessonVars(item.ground), position: "relative", inset: "auto", background: "none" }}>
        <button type="button" className={`${styles.bouton} ${styles.retour}`} onClick={() => onAller(null)}>
          ← Liste
        </button>
        {passer}
        <p className={styles.note}>
          {TYPES[item.type]} · {item.label}
          {item.ami && ` · avec ${AMIS[item.ami].nom}`}
        </p>
        <h2 className={styles.titre}>
          <Rich text={item.titre} />
        </h2>
        <p>{item.resume}</p>
        {item.accroche && <p>« {item.accroche} »</p>}
        <div className={styles.actions}>
          <button type="button" className={styles.principal} onClick={onJouer}>
            Jouer
          </button>
          {tire && (
            <button type="button" className={styles.bouton} onClick={() => setGraine(nouvelleGraine())}>
              Nouvelles valeurs
            </button>
          )}
        </div>
        {tire && <p className={styles.note}>Les étapes marquées « tirage » changent à chaque essai : ce qui suit est un exemple.</p>}

        {item.ecran.k === "examen"
          ? item.ecran.questions.map((q, i) => (
              <section key={i} className={styles.carte}>
                <div className={styles.carteTete}>
                  <span>
                    {i + 1} · {q.notion}
                  </span>
                </div>
                <p className={styles.question}>
                  <Rich text={q.enonce} />
                </p>
                <Options options={q.options.map((texte) => ({ texte }))} bonne={q.bonne} />
              </section>
            ))
          : etapes.map((e, i) => (
              <section key={i} className={styles.carte}>
                <div className={styles.carteTete}>
                  <span>
                    {i + 1} · {nomEtape(e)}
                    {cles[i] && ` · tirage ${cles[i].split(":")[0]}`}
                  </span>
                </div>
                <EtapeVue e={e} ami={item.ami} />
              </section>
            ))}
        {passer}
      </article>
    </ProfContext.Provider>
  );
}

/** Le vrai écran de l'élève. */
function Ecran({ item, onExit }: { item: Item; onExit: () => void }) {
  const { ecran, ground, label, numero, parc } = item;
  const index = numero - 1;
  if (ecran.k === "examen") {
    const s = SUBJECTS.find((x) => x.id === item.matiere);
    return <ExamFlow chapterKey={ecran.chapitre} label={`${s?.name} · ${item.annee}`} chapterTitle={item.titre} ground={ground} ami={ecran.ami} questions={ecran.questions} onExit={onExit} />;
  }
  const commun = { ground, label, numero, onExit, onComplete: onExit };
  if (ecran.k === "lecon") return <LessonScreen lecon={ecran.lecon} {...commun} />;
  const { notion, reverbere } = ecran;
  if (estEvaluation(reverbere.type)) return <Evaluation parkKey={parc} index={index} notion={notion} reverbere={reverbere} ground={ground} label={label} onExit={onExit} />;
  return <NotionLesson id={`${parc}/${index}`} notion={notion} reverbere={{ ...reverbere, type: reverbere.type }} {...commun} />;
}
