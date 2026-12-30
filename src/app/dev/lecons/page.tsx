"use client";

import { useEffect, useState } from "react";
import { LessonScreen } from "@/components/lesson/LessonScreen";
import { ExamFlow } from "@/components/exam/ExamFlow";
import { getExam, getLesson } from "@/components/lesson/content";
import { islandColor } from "@/components/chapters/island";
import { Evaluation } from "@/components/evaluation/Evaluation";
import { getReverbere, PARCS_NOTIONS } from "@/components/lesson/notion";
import { NotionLesson } from "@/components/lesson/notion/NotionLesson";

// Prévisualisation des leçons rédigées, sans passer par le parc (relecture des contenus).
// /dev/lecons?l=<clé du parc>|<n° de leçon>  ou  ?e=<clé du chapitre>  ou  ?n=<n° de réverbère du parc des puissances>

const PARC_NOTIONS = "math/3ème/1/0";
const CTX_NOTIONS = "MATH · 3ème · Calculs numériques";

const ITEMS = [
  { label: "MATH 3ème · Les boîtes de Noisette", park: "math/3ème/0/0", i: 0, ground: islandColor(0, 0), ctx: "MATH · 3ème · Divisibilité et nombres premiers" },
  { label: "MATH 3ème · Rechercher des diviseurs", park: "math/3ème/0/0", i: 1, ground: islandColor(0, 0), ctx: "MATH · 3ème · Divisibilité et nombres premiers" },
  { label: "MATH 3ème · Aide Gribouille (exercices)", park: "math/3ème/0/0", i: 2, ground: islandColor(0, 0), ctx: "MATH · 3ème · Divisibilité et nombres premiers" },
  { label: "HISTOIRE 3ème · Une guerre mondiale", park: "histoire-geo/3ème/2/0", i: 0, ground: islandColor(2, 2), ctx: "HISTOIRE-GÉO · 3ème · La Seconde Guerre mondiale" },
  { label: "MATH 6ème · Droites parallèles et perpendiculaires", park: "math/6ème/3/0", i: 0, ground: islandColor(0, 3), ctx: "MATH · 6ème · Droites, cercles et angles" },
  { label: "MATH 3ème · Factoriser avec les identités", park: "math/3ème/7/1", i: 0, ground: islandColor(0, 7), ctx: "MATH · 3ème · Calcul littéral et identités remarquables" },
];

export default function LeconsPreview() {
  const [sel, setSel] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    // Lecture unique de l'URL au chargement (pas de window côté serveur).
    setSel(q.get("l") ? `l:${q.get("l")}` : q.get("e") ? `e:${q.get("e")}` : q.get("n") ? `n:${q.get("n")}` : null);
  }, []);

  if (sel?.startsWith("n:")) {
    const i = Number(sel.slice(2));
    const rev = getReverbere(PARC_NOTIONS, i);
    if (rev) {
      const { notion, reverbere } = rev;
      const exit = () => setSel(null);
      return reverbere.type === "dm" || reverbere.type === "controle" ? (
        <Evaluation parkKey={PARC_NOTIONS} index={i} notion={notion} reverbere={reverbere} ground={islandColor(0, 1)} label={CTX_NOTIONS} onExit={exit} />
      ) : (
        <NotionLesson id={`${PARC_NOTIONS}/${i}`} notion={notion} reverbere={{ ...reverbere, type: reverbere.type }} ground={islandColor(0, 1)} label={CTX_NOTIONS} numero={i + 1} onExit={exit} onComplete={exit} />
      );
    }
  }
  if (sel?.startsWith("l:")) {
    const [park, i] = sel.slice(2).split("|");
    const item = ITEMS.find((it) => it.park === park && it.i === Number(i)) ?? ITEMS[1];
    return (
      <LessonScreen
        lecon={getLesson(item.park, item.i, item.label)}
        ground={item.ground}
        label={item.ctx}
        numero={item.i + 1}
        onExit={() => setSel(null)}
        onComplete={() => setSel(null)}
      />
    );
  }
  if (sel?.startsWith("e:")) {
    return (
      <ExamFlow
        chapterKey="math/3ème/0"
        label="MATH · 3ème"
        chapterTitle="Divisibilité et nombres premiers"
        ground={islandColor(0, 0)}
        ami={getExam("math/3ème/0")!.ami}
        questions={getExam("math/3ème/0")!.questions}
        onExit={() => setSel(null)}
      />
    );
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700 }}>Leçons rédigées</h1>
      {PARCS_NOTIONS[PARC_NOTIONS].flatMap((n) => n.reverberes.map((r, k) => ({ r, k, id: n.id }))).map(({ r, k, id }, i) => (
        <button key={i} type="button" onClick={() => setSel(`n:${i}`)} style={{ textAlign: "left", padding: 12, border: "2px solid #14102a", borderRadius: 12 }}>
          {id} · réverbère {k + 1} · {r.titre}
        </button>
      ))}
      {ITEMS.map((it) => (
        <button key={it.label} type="button" onClick={() => setSel(`l:${it.park}|${it.i}`)} style={{ textAlign: "left", padding: 12, border: "2px solid #14102a", borderRadius: 12 }}>
          {it.label}
        </button>
      ))}
      <button type="button" onClick={() => setSel("e:math/3ème/0")} style={{ textAlign: "left", padding: 12, border: "2px solid #14102a", borderRadius: 12 }}>
        Examens · Divisibilité et nombres premiers
      </button>
    </main>
  );
}
