"use client";

import { useSession } from "next-auth/react";
import { COMPTE_SIMULE } from "@/lib/simulation";

export type Statut = "chargement" | "connecte" | "deconnecte";

/** Sans connexion, seuls l'accueil (grille fermée) et les réglages sont accessibles. */
export function useCompte(): { statut: Statut; simule: boolean } {
  const { data, status } = useSession();
  if (status === "loading") return { statut: "chargement", simule: false };
  // Une session sans identifiant (émise avant l'ajout de googleId) ne permet pas de sauvegarder.
  const id = status === "authenticated" ? data.user?.id : undefined;
  return { statut: id ? "connecte" : "deconnecte", simule: id === COMPTE_SIMULE };
}
