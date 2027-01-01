"use client";

import { useEffect, useState } from "react";
import { MenuScreen } from "./menu/MenuScreen";
import { SubjectScreen } from "./subjects/SubjectScreen";
import { ChapterScreen } from "./chapters/ChapterScreen";
import { CourseScreen } from "./courses/CourseScreen";
import { ParkScreen } from "./park/ParkScreen";
import { ParkLamp } from "./park/LampView";
import { LessonScreen } from "./lesson/LessonScreen";
import { ExamFlow } from "./exam/ExamFlow";
import { Evaluation } from "./evaluation/Evaluation";
import { getReverbere } from "./lesson/notion";
import { NotionLesson } from "./lesson/notion/NotionLesson";
import { estEvaluation } from "./evaluation/lueurs";
import { bestReward, ETOILES, LIGHTS } from "./exam/rewards";
import { chapterKey, getExam, getLesson } from "./lesson/content";
import { parkKey } from "./park/data";
import { SUBJECTS, YEARS } from "./subjects/data";
import { CHAPTERS } from "./chapters/data";
import { getCourses } from "./courses/data";
import { islandColor } from "./chapters/island";
import { useDebugParc } from "@/lib/debug";
import { completeLesson, setDernierParc, useProgress } from "@/lib/progress";
import type { TravelDir } from "./space/travel";
import { NavBar, type NavTarget } from "./nav/NavBar";
import navStyles from "./nav/NavBar.module.css";
import { TerrierScreen } from "./terrier/TerrierScreen";
import { ReglagesScreen } from "./nav/ReglagesScreen";
import { useCompte, type Statut } from "./nav/compte";

type ParkRef = { subjectId: string; year: string; chapterIndex: number; courseIndex: number; dir: TravelDir };

type State =
  | { screen: "menu" }
  | { screen: "subjects"; from: "menu" | "chapters" | "nav"; subjectId?: string; year?: string }
  | { screen: "chapters"; subjectId: string; year: string; returnFrom?: number }
  | { screen: "courses"; subjectId: string; year: string; chapterIndex: number; arriveDir?: TravelDir }
  | ({ screen: "park"; retour?: number } & ParkRef)
  | ({ screen: "lesson"; index: number } & ParkRef)
  | ({ screen: "exam" } & ParkRef)
  | { screen: "terrier" }
  | { screen: "preferences" };

// Sans connexion, seuls l'accueil (grille fermée) et les réglages sont accessibles.
const PUBLICS: State["screen"][] = ["menu", "preferences"];
const RESERVES: NavTarget[] = ["planete", "parc", "terrier"];

function navActive(screen: State["screen"]): NavTarget | null {
  switch (screen) {
    case "menu":
      return "accueil";
    case "subjects":
    case "chapters":
    case "courses":
      return "planete";
    case "park":
    case "lesson":
    case "exam":
      return "parc";
    case "terrier":
      return "terrier";
    case "preferences":
      return "preferences";
  }
}

function subjectInfo(subjectId: string, year: string, chapterIndex: number) {
  const s = Math.max(0, SUBJECTS.findIndex((x) => x.id === subjectId));
  const y = Math.max(0, YEARS.indexOf(year));
  const subject = SUBJECTS[s];
  return {
    ground: islandColor(s, chapterIndex),
    subjectLabel: `${subject.name} · ${year}`,
    chapterTitle: CHAPTERS[subject.id]?.[y]?.[chapterIndex] ?? "",
  };
}

// Enchaînement des écrans de l'application, sous la barre de navigation.
export function AppFlow() {
  const [state, setState] = useState<State>({ screen: "menu" });
  const { statut } = useCompte();
  const connecte = statut === "connecte";
  // Dernier parc visité, gardé dans la progression (donc sur tous les appareils du compte).
  const lastPark = useProgress().dernierParc ?? null;
  const home = () => setState({ screen: "menu" });

  useEffect(() => {
    if (state.screen !== "park") return;
    const { subjectId, year, chapterIndex, courseIndex, dir } = state;
    setDernierParc({ subjectId, year, chapterIndex, courseIndex, dir });
  }, [state]);

  // Déconnecté (ou session expirée) : retour à l'accueil, grille fermée.
  useEffect(() => {
    if (statut === "deconnecte" && !PUBLICS.includes(state.screen)) setState({ screen: "menu" });
  }, [statut, state.screen]);

  function go(target: NavTarget) {
    switch (target) {
      case "accueil":
        return home();
      case "planete": {
        // Les planètes, centrées sur la matière en cours (ou celle du dernier parc).
        const cur = "subjectId" in state ? state : lastPark;
        return setState({ screen: "subjects", from: "nav", subjectId: cur?.subjectId, year: cur?.year });
      }
      case "parc":
        if (lastPark) {
          const { subjectId, year, chapterIndex, courseIndex, dir } = lastPark;
          setState({ screen: "park", subjectId, year, chapterIndex, courseIndex, dir });
        }
        return;
      case "terrier":
        return setState({ screen: "terrier" });
      case "preferences":
        return setState({ screen: "preferences" });
    }
  }

  return (
    <>
      <NavBar active={navActive(state.screen)} onGo={go} locked={connecte ? [] : RESERVES} disabled={lastPark ? [] : ["parc"]} />
      <div className={navStyles.stage} data-stage>
        <Screen state={state} setState={setState} statut={statut} />
      </div>
    </>
  );
}

function Screen({ state, setState, statut }: { state: State; setState: (s: State) => void; statut: Statut }) {
  const progress = useProgress();
  useDebugParc(
    state.screen === "park" || state.screen === "lesson" || state.screen === "exam"
      ? { parkKey: parkKey(state.subjectId, state.year, state.chapterIndex, state.courseIndex), chapterKey: chapterKey(state.subjectId, state.year, state.chapterIndex) }
      : null,
  );

  switch (state.screen) {
    case "menu":
      return (
        <MenuScreen
          verrou={statut === "connecte" ? null : statut}
          onLocked={() => setState({ screen: "preferences" })}
          onEntered={() => setState({ screen: "subjects", from: "menu" })}
        />
      );

    case "subjects":
      return (
        <SubjectScreen
          intro={state.from === "menu"}
          returning={state.from === "chapters"}
          initialSubjectId={state.subjectId}
          initialYear={state.year}
          onSelect={(subjectId, year) => setState({ screen: "chapters", subjectId, year })}
        />
      );

    case "terrier":
      return <TerrierScreen progress={progress} />;

    case "preferences":
      return <ReglagesScreen />;

    case "chapters": {
      const { subjectId, year } = state;
      return (
        <ChapterScreen
          subjectId={subjectId}
          year={year}
          returnFrom={state.returnFrom}
          onBack={() => setState({ screen: "subjects", from: "chapters", subjectId, year })}
          onSelectChapter={(chapterIndex) => setState({ screen: "courses", subjectId, year, chapterIndex })}
        />
      );
    }

    case "courses": {
      const { subjectId, year, chapterIndex } = state;
      return (
        <CourseScreen
          subjectId={subjectId}
          year={year}
          chapterIndex={chapterIndex}
          arriveDir={state.arriveDir}
          onBack={() => setState({ screen: "chapters", subjectId, year, returnFrom: chapterIndex })}
          onSelectCourse={(courseIndex, dir) => setState({ screen: "park", subjectId, year, chapterIndex, courseIndex, dir })}
        />
      );
    }

    case "park": {
      const { subjectId, year, chapterIndex, courseIndex, dir } = state;
      const ref: ParkRef = { subjectId, year, chapterIndex, courseIndex, dir };
      const key = parkKey(subjectId, year, chapterIndex, courseIndex);
      const chKey = chapterKey(subjectId, year, chapterIndex);
      const best = bestReward(progress.exams[chKey]);
      // Les DM et contrôles gardent leur meilleur niveau (étoiles, platine) sur le sentier.
      const niveaux: Record<number, number> = {};
      for (const [k, r] of Object.entries(progress.records)) {
        if (k.startsWith(`${key}/`)) niveaux[Number(k.slice(key.length + 1))] = r.meilleur;
      }
      return (
        <ParkScreen
          niveaux={niveaux}
          retour={state.retour}
          key={key}
          parkKey={key}
          ground={subjectInfo(subjectId, year, chapterIndex).ground}
          arriveDir={dir}
          seen={progress.seen[key] ?? 0}
          onBack={(d) => setState({ screen: "courses", subjectId, year, chapterIndex, arriveDir: d })}
          onSelectLesson={(index) => setState({ screen: "lesson", index, ...ref })}
          exam={getExam(chKey) ? { glass: best === "eteint" ? null : LIGHTS[best].glass, etoiles: ETOILES[best], platine: best === "platine", onOpen: () => setState({ screen: "exam", ...ref }) } : undefined}
        />
      );
    }

    case "lesson": {
      const { subjectId, year, chapterIndex, courseIndex, index, dir } = state;
      const key = parkKey(subjectId, year, chapterIndex, courseIndex);
      const info = subjectInfo(subjectId, year, chapterIndex);
      const courseTitle = getCourses(subjectId, year, chapterIndex)[courseIndex] ?? "";
      // Au retour, le parc dézoome depuis le réverbère de la leçon.
      const backToPark = () => setState({ screen: "park", subjectId, year, chapterIndex, courseIndex, dir, retour: index });
      const hasExam = !!getExam(chapterKey(subjectId, year, chapterIndex));
      const zoomed = (screenNode: React.ReactNode) => (
        <ParkLamp.Provider value={{ parkKey: key, index, hasExam }}>
          <div style={{ position: "fixed", inset: 0, background: info.ground }}>{screenNode}</div>
        </ParkLamp.Provider>
      );
      const screen = {
        ground: info.ground,
        label: `${info.subjectLabel} · ${info.chapterTitle}`,
        numero: index + 1,
        onExit: backToPark,
        onComplete: (lueurs: number) => {
          completeLesson(key, index, lueurs);
          backToPark();
        },
      };
      const rev = getReverbere(key, index);
      if (!rev) return zoomed(<LessonScreen key={`${key}/${index}`} lecon={getLesson(key, index, courseTitle)} {...screen} />);
      const { notion, reverbere } = rev;
      if (estEvaluation(reverbere.type)) {
        return zoomed(<Evaluation key={`${key}/${index}`} parkKey={key} index={index} notion={notion} reverbere={reverbere} ground={info.ground} label={screen.label} onExit={backToPark} />);
      }
      return zoomed(<NotionLesson key={`${key}/${index}`} id={`${key}/${index}`} notion={notion} reverbere={{ ...reverbere, type: reverbere.type }} {...screen} />);
    }

    case "exam": {
      const { subjectId, year, chapterIndex, courseIndex, dir } = state;
      const chKey = chapterKey(subjectId, year, chapterIndex);
      const info = subjectInfo(subjectId, year, chapterIndex);
      const examen = getExam(chKey);
      if (!examen) return null;
      return (
        <ExamFlow
          chapterKey={chKey}
          label={info.subjectLabel}
          chapterTitle={info.chapterTitle}
          ground={info.ground}
          ami={examen.ami}
          questions={examen.questions}
          onExit={() => setState({ screen: "park", subjectId, year, chapterIndex, courseIndex, dir })}
        />
      );
    }
  }
}
