"use client";

import { useState } from "react";
import { MenuScreen } from "./menu/MenuScreen";
import { SubjectScreen } from "./subjects/SubjectScreen";
import { ChapterScreen } from "./chapters/ChapterScreen";
import { CourseScreen } from "./courses/CourseScreen";
import { ParkScreen } from "./park/ParkScreen";
import { LessonScreen } from "./lesson/LessonScreen";
import { ExamFlow } from "./exam/ExamFlow";
import { bestReward, LIGHTS } from "./exam/rewards";
import { chapterKey, getExam, getLesson } from "./lesson/content";
import { parkKey } from "./park/data";
import { SUBJECTS, YEARS } from "./subjects/data";
import { CHAPTERS } from "./chapters/data";
import { getCourses } from "./courses/data";
import { islandColor } from "./chapters/island";
import { completeLesson, useProgress } from "@/lib/progress";
import type { TravelDir } from "./space/travel";

type ParkRef = { subjectId: string; year: string; chapterIndex: number; courseIndex: number; dir: TravelDir };

type State =
  | { screen: "menu" }
  | { screen: "subjects"; from: "menu" | "chapters"; subjectId?: string; year?: string }
  | { screen: "chapters"; subjectId: string; year: string; returnFrom?: number }
  | { screen: "courses"; subjectId: string; year: string; chapterIndex: number; arriveDir?: TravelDir }
  | ({ screen: "park" } & ParkRef)
  | ({ screen: "lesson"; index: number } & ParkRef)
  | ({ screen: "exam" } & ParkRef);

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

// Enchaînement des écrans de l'application.
export function AppFlow() {
  const [state, setState] = useState<State>({ screen: "menu" });
  const progress = useProgress();
  const home = () => setState({ screen: "menu" });

  switch (state.screen) {
    case "menu":
      return <MenuScreen onEntered={() => setState({ screen: "subjects", from: "menu" })} />;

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

    case "chapters": {
      const { subjectId, year } = state;
      return (
        <ChapterScreen
          subjectId={subjectId}
          year={year}
          returnFrom={state.returnFrom}
          onBack={() => setState({ screen: "subjects", from: "chapters", subjectId, year })}
          onHome={home}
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
          onHome={home}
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
      return (
        <ParkScreen
          key={key}
          parkKey={key}
          ground={subjectInfo(subjectId, year, chapterIndex).ground}
          arriveDir={dir}
          seen={progress.seen[key] ?? 0}
          onBack={(d) => setState({ screen: "courses", subjectId, year, chapterIndex, arriveDir: d })}
          onHome={home}
          onSelectLesson={(index) => setState({ screen: "lesson", index, ...ref })}
          exam={getExam(chKey) ? { glass: best === "eteint" ? null : LIGHTS[best].glass, onOpen: () => setState({ screen: "exam", ...ref }) } : undefined}
        />
      );
    }

    case "lesson": {
      const { subjectId, year, chapterIndex, courseIndex, index, dir } = state;
      const key = parkKey(subjectId, year, chapterIndex, courseIndex);
      const info = subjectInfo(subjectId, year, chapterIndex);
      const courseTitle = getCourses(subjectId, year, chapterIndex)[courseIndex] ?? "";
      const backToPark = () => setState({ screen: "park", subjectId, year, chapterIndex, courseIndex, dir });
      return (
        <LessonScreen
          key={`${key}/${index}`}
          lecon={getLesson(key, index, courseTitle)}
          ground={info.ground}
          label={`${info.subjectLabel} · ${info.chapterTitle}`}
          numero={index + 1}
          onExit={backToPark}
          onComplete={(lueurs) => {
            completeLesson(key, index, lueurs);
            backToPark();
          }}
        />
      );
    }

    case "exam": {
      const { subjectId, year, chapterIndex, courseIndex, dir } = state;
      const chKey = chapterKey(subjectId, year, chapterIndex);
      const info = subjectInfo(subjectId, year, chapterIndex);
      return (
        <ExamFlow
          chapterKey={chKey}
          label={info.subjectLabel}
          chapterTitle={info.chapterTitle}
          ground={info.ground}
          questions={getExam(chKey) ?? []}
          onExit={() => setState({ screen: "park", subjectId, year, chapterIndex, courseIndex, dir })}
        />
      );
    }
  }
}
