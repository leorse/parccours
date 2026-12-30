import { CLE_HEADER, cleBienFormee } from "./cleApiFormat";

// Client 1min.ai, côté serveur. La clé vient de l'appareil de l'élève (Réglages), dans un
// en-tête de chaque requête : le Worker la relaie, sans jamais l'enregistrer ni la journaliser.

const API_ORIGIN = "https://api.1min.ai";
const MODEL = "gpt-4o-mini";

/** 1min.ai ne reconnaît pas la clé : fausse, supprimée, désactivée ou expirée. */
export class CleRefusee extends Error {}

/** Clé transmise par l'appareil, ou null si elle est absente ou mal formée. */
export function cleDeLaRequete(request: Request): string | null {
  const cle = request.headers.get(CLE_HEADER);
  return cle && cleBienFormee(cle) ? cle : null;
}

export async function streamChat(prompt: string, cle: string): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(`${API_ORIGIN}/api/chat-with-ai?isStreaming=true`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "API-KEY": cle,
    },
    body: JSON.stringify({
      type: "UNIFY_CHAT_WITH_AI",
      model: MODEL,
      promptObject: {
        prompt,
        settings: {
          historySettings: {
            historyMessageLimit: 20,
          },
        },
      },
    }),
  });

  if (res.status === 401) throw new CleRefusee();
  if (!res.ok || !res.body) {
    throw new Error(`1min.ai chat-with-ai failed: ${res.status} ${await res.text()}`);
  }

  return res.body;
}

/**
 * Teste la clé en listant les modèles : aucun texte n'est généré.
 * L'API ne donne ni date d'expiration ni solde de crédits, seulement « invalide ou inactive » (401).
 */
export async function testerCle(cle: string): Promise<void> {
  const res = await fetch(`${API_ORIGIN}/openai/v1/models`, {
    headers: { Authorization: `Bearer ${cle}` },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  await res.body?.cancel();
  if (res.status === 401) throw new CleRefusee();
  if (!res.ok) throw new Error(`1min.ai models failed: ${res.status}`);
}
