"use client";

import { useEffect, useState } from "react";
import { getProgress, marquerVus } from "@/lib/progress";
import { LessonScreen } from "../LessonScreen";
import type { Lecon } from "../types";
import { nouvelleLecon } from "./index";
import type { Notion, Reverbere } from "./types";

type Props = Omit<Parameters<typeof LessonScreen>[0], "lecon"> & {
  id: string;
  notion: Notion;
  reverbere: Reverbere & { type: Lecon["type"] };
};

/** Une leçon de notion : les valeurs sont tirées à l'ouverture et restent fixes tout le long. */
export function NotionLesson({ id, notion, reverbere, ...screen }: Props) {
  const [essai] = useState(() => nouvelleLecon(id, notion, reverbere, getProgress().vus));
  useEffect(() => marquerVus(essai.cles), [essai]);
  return <LessonScreen lecon={essai.lecon} {...screen} />;
}
