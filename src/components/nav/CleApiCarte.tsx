"use client";

import { useState, type FormEvent } from "react";
import { enregistrerCle, oublierCle, testerCle, useCleApi, type ResultatTest } from "@/lib/cleApi";
import styles from "./NavBar.module.css";

const MESSAGES: Record<ResultatTest, string> = {
  valide: "La clé fonctionne.",
  refusee: "1min.ai refuse cette clé : elle est fausse, désactivée ou expirée.",
  format: "Ce texte ne ressemble pas à une clé : vérifie qu'il n'y a ni espace ni accent.",
  session: "Ta session a expiré : reconnecte-toi, puis réessaie.",
  indisponible: "Impossible de vérifier la clé pour le moment. Réessaie plus tard.",
};

const dateHeure = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short" });

/** Réglages : clé API 1min.ai, gardée sur cet appareil seulement. */
export function CleApiCarte() {
  const enregistree = useCleApi();
  const [saisie, setSaisie] = useState("");
  const [attente, setAttente] = useState(false);
  const [resultat, setResultat] = useState<ResultatTest | null>(null);

  async function lancer(test: Promise<ResultatTest>) {
    setAttente(true);
    setResultat(null);
    const r = await test;
    setResultat(r);
    setAttente(false);
    return r;
  }

  async function enregistrer(e: FormEvent) {
    e.preventDefault();
    if ((await lancer(enregistrerCle(saisie.trim()))) === "valide") setSaisie("");
  }

  return (
    <section className={styles.carte}>
      <h2>Clé API de l&apos;IA</h2>
      {enregistree ? (
        <>
          <p>
            Clé 1min.ai <code>••••{enregistree.cle.slice(-4)}</code>
            <br />
            <span className={enregistree.refusee ? styles.erreur : styles.succes}>{enregistree.refusee ? "Refusée" : "Valide"}</span>
            {enregistree.controle > 0 && `, vérifiée le ${dateHeure.format(enregistree.controle)}`}
          </p>
          <button type="button" className={styles.bouton} disabled={attente} onClick={() => lancer(testerCle(enregistree.cle))}>
            {attente ? "Vérification…" : "Tester la clé"}
          </button>
          <button
            type="button"
            className={styles.boutonSecondaire}
            disabled={attente}
            onClick={() => {
              oublierCle();
              setResultat(null);
            }}
          >
            Supprimer la clé
          </button>
        </>
      ) : (
        <form className={styles.formulaire} onSubmit={enregistrer}>
          <p>Colle ta clé 1min.ai pour que tes réponses soient analysées par l&apos;IA. Sans clé, l&apos;analyse est plus simple.</p>
          <label htmlFor="cle-api">Clé API</label>
          <input
            id="cle-api"
            type="password"
            className={styles.champ}
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            disabled={attente}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
          <button type="submit" className={styles.bouton} disabled={attente || !saisie.trim()}>
            {attente ? "Vérification…" : "Vérifier et enregistrer"}
          </button>
        </form>
      )}
      <p role="status" className={resultat === "valide" ? styles.succes : styles.erreur} hidden={!resultat}>
        {resultat && MESSAGES[resultat]}
      </p>
      <p>La clé reste sur cet appareil et s&apos;efface à la déconnexion.</p>
    </section>
  );
}
