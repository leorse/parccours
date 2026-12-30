// Partagé par le navigateur et le serveur.

/** Le nom contient « key » : Cloudflare masque la valeur de ces en-têtes dans ses journaux. */
export const CLE_HEADER = "x-one-min-ai-api-key";

/** Une seule suite de caractères ASCII visibles : tout ce qu'un en-tête HTTP accepte sans risque. */
export const cleBienFormee = (cle: string) => /^[\x21-\x7e]{8,512}$/.test(cle);
