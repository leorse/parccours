import { auth } from "@/auth";
import { cleDeLaRequete, CleRefusee, testerCle } from "@/lib/oneMinAi";

// Teste la clé API saisie dans les Réglages. Rien n'est enregistré ici.
// 403 = clé refusée par 1min.ai (401 est réservé à la session).
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const cle = cleDeLaRequete(request);
  if (!cle) {
    return Response.json({ error: "Missing API key" }, { status: 400 });
  }
  try {
    await testerCle(cle);
    return Response.json({ ok: true });
  } catch (e) {
    if (e instanceof CleRefusee) return Response.json({ error: "API key rejected" }, { status: 403 });
    return Response.json({ error: "AI unavailable" }, { status: 503 });
  }
}
