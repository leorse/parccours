import { mulberry32 } from "../../space/sky";
import type { Etape } from "../types";
import { GABARITS } from "./gabarits";
import type { GabaritId, Source } from "./types";

// Un essai = une graine et la liste des clés tirées (« G7:9^3 »). Ces deux données
// suffisent à reconstruire exactement les mêmes questions (reprise d'un DM).

/** Valeurs déjà vues par l'élève, par gabarit, de la plus ancienne à la plus récente. */
export type Vus = Record<string, string[]>;

/** Choisit les valeurs d'un nouvel essai : une clé par étape générée, "" pour les étapes fixes. */
export function choisir(sources: Source[], graine: number, vus: Vus): string[] {
  const alea = mulberry32(graine);
  const slots = sources.map((s, i) => {
    if (s.source === "fixe") return null;
    const ids = Array.isArray(s.gabarit) ? s.gabarit : [s.gabarit];
    const gid = ids[Math.floor(alea() * ids.length)];
    const g = GABARITS[gid];
    const domaine = g.tirages().filter((t) => !s.n || g.exposant?.(t) === s.n);
    return { i, gid, g, domaine };
  });
  const cles: string[] = sources.map(() => "");
  const pris = new Set<string>();
  // Les domaines les plus petits d'abord : ce sont les plus faciles à bloquer.
  for (const slot of slots.filter((s) => s !== null).sort((x, y) => x.domaine.length - y.domaine.length)) {
    const { i, gid, g, domaine } = slot;
    // Aucune puissance partagée entre deux questions d'un même essai.
    const libres = domaine.filter((t) => g.couples(t).every((c) => !pris.has(c)));
    // Plus rien de libre (base 10, dans N4) : au moins, ne pas reposer exactement la même question.
    const autres = domaine.filter((t) => !cles.includes(`${gid}:${g.cle(t)}`));
    const candidats = libres.length ? libres : autres.length ? autres : domaine;
    const ordre = new Map((vus[gid] ?? []).map((c, k) => [c, k]));
    const neufs = candidats.filter((t) => !ordre.has(g.cle(t)));
    // Tout a été vu : la valeur la plus ancienne revient en premier.
    const t = neufs.length ? neufs[Math.floor(alea() * neufs.length)] : candidats.reduce((x, y) => (ordre.get(g.cle(y))! < ordre.get(g.cle(x))! ? y : x));
    g.couples(t).forEach((c) => pris.add(c));
    cles[i] = `${gid}:${g.cle(t)}`;
  }
  return cles;
}

export const gabaritDe = (cle: string) => cle.slice(0, cle.indexOf(":")) as GabaritId;

/** Reconstruit les étapes d'un essai ; `null` si une clé n'existe plus (contenu modifié). */
export function construire(sources: Source[], graine: number, cles: string[]): Etape[] | null {
  if (cles.length !== sources.length) return null;
  const out: Etape[] = [];
  for (const [i, s] of sources.entries()) {
    if (s.source === "fixe") {
      out.push(s.etape);
      continue;
    }
    const g = GABARITS[gabaritDe(cles[i])];
    const t = g?.tirages().find((x) => g.cle(x) === cles[i].slice(cles[i].indexOf(":") + 1));
    const faire = g?.formats[s.format];
    if (t === undefined || !faire) return null;
    out.push(faire(t, mulberry32(graine ^ Math.imul(i + 1, 0x9e3779b1))));
  }
  return out;
}

export const nouvelleGraine = () => Math.floor(Math.random() * 2 ** 31);
