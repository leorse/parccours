"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import { setDebug, useDebug } from "@/lib/debug";
import { deconnexion } from "@/lib/progress";
import { SIMULATION_DISPONIBLE } from "@/lib/simulation";
import { CleApiCarte } from "./CleApiCarte";
import { useCompte } from "./compte";
import styles from "./NavBar.module.css";

// Réglages : connexion au compte Google, qui sauvegarde la progression (D1).
// En dev (`npm run dev`), des interrupteurs simulent la connexion et activent le mode debug.
export function ReglagesScreen() {
  const { data, update } = useSession();
  const { statut, simule } = useCompte();
  const debug = useDebug();
  const [attente, setAttente] = useState(false);

  async function seDeconnecter() {
    setAttente(true);
    deconnexion();
    await signOut({ redirect: false });
    await update();
    setAttente(false);
  }

  async function simuler(on: boolean) {
    setAttente(true);
    if (on) {
      // Un autre compte était connecté : sa progression quitte ce navigateur.
      if (statut === "connecte") deconnexion();
      await signIn("simulation", { redirect: false });
    } else {
      deconnexion();
      await signOut({ redirect: false });
    }
    await update();
    setAttente(false);
  }

  const user = data?.user;

  return (
    <div className={styles.prefs}>
      <h1>Réglages</h1>

      <section className={styles.carte}>
        <h2>Mon compte</h2>
        {statut === "chargement" && <p>…</p>}
        {statut === "deconnecte" && (
          <>
            <p>Connecte-toi avec ton compte Google pour entrer dans le parc. Ta progression et tes trophées seront sauvegardés, sur tous tes appareils.</p>
            <button type="button" className={styles.bouton} disabled={attente} onClick={() => signIn("google")}>
              Se connecter avec Google
            </button>
          </>
        )}
        {statut === "connecte" && (
          <>
            <div className={styles.profil}>
              {user?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt="" referrerPolicy="no-referrer" />
              ) : (
                <span aria-hidden="true">{(user?.name ?? "?").slice(0, 1)}</span>
              )}
              <div>
                <b>{user?.name ?? "Élève"}</b>
                {simule ? <small className={styles.simule}>Connexion simulée (dev)</small> : user?.email && <small>{user.email}</small>}
              </div>
            </div>
            <p>Ta progression est sauvegardée.</p>
            <button type="button" className={styles.boutonSecondaire} disabled={attente} onClick={seDeconnecter}>
              Se déconnecter
            </button>
          </>
        )}
      </section>

      {statut === "connecte" && <CleApiCarte />}

      {SIMULATION_DISPONIBLE && (
        <section className={`${styles.carte} ${styles.dev}`}>
          <h2>Mode développeur</h2>
          <label className={styles.interrupteur}>
            <input type="checkbox" checked={simule} disabled={attente || statut === "chargement"} onChange={(e) => simuler(e.target.checked)} />
            <span>Simuler la connexion Google</span>
          </label>
          <p>Uniquement sous <code>npm run dev</code> : un compte de test, sauvegardé dans la base D1 locale. Une fois déployé, c&apos;est Google ou rien.</p>
          <label className={styles.interrupteur}>
            <input type="checkbox" checked={debug} onChange={(e) => setDebug(e.target.checked)} />
            <span>Mode debug</span>
          </label>
          <p>Boutons flottants à droite de l&apos;écran : voir les réponses, choisir les scores et les étoiles, passer une étape.</p>
        </section>
      )}
    </div>
  );
}
