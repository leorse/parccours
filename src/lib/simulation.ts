// Connexion simulée, pour développer sans compte Google : uniquement sous `npm run dev`
// (NODE_ENV vaut "development"). Un build de production (Cloudflare, preview locale)
// ne connaît que Google. Partagé par le serveur (src/auth.ts) et l'interface.

export const SIMULATION_DISPONIBLE = process.env.NODE_ENV === "development";

/** Identifiant du compte simulé : sa progression va dans la base D1 locale. */
export const COMPTE_SIMULE = "dev-simule";
