"use client";

import { useStep, useStepState } from "../stepContext";

// Cycle d'un défi : VÉRIFIER → bandeau juste / faux → CONTINUER ou RÉESSAYER.
// Une fois la bonne réponse validée, la réponse est figée (même en revenant en arrière).
export function useChallenge(gagne = 10) {
  const { result, sobre } = useStep();
  const [verdict, setVerdict] = useStepState<null | "ok" | "ko">("verdict", null);
  const [tries, setTries] = useStepState("tries", 0);
  const solved = verdict === "ok";

  function verify(ok: boolean) {
    setVerdict(ok ? "ok" : "ko");
    if (ok) result({ lueurs: sobre ? 0 : gagne, firstTry: tries === 0 });
    setTries(tries + 1);
  }

  return { verdict, solved, verify, retry: () => setVerdict(null), lueurs: sobre ? 0 : gagne };
}
