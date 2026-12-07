// Moteur d'analyse des calculs guidés (factorisation, développement).
// Réécriture en TypeScript de l'API décrite dans la spec (§ 9.2) :
// parse, render, renderPoly, checkStep, analyseFinale, checkJalons.
// Pur, sans dépendance : peut tourner dans un Worker.

/* ------------------------------------------------------------------ */
/* Arbre syntaxique                                                    */
/* ------------------------------------------------------------------ */

export type Ast =
  | { t: "num"; v: number }
  | { t: "var" }
  | { t: "add"; terms: { sign: 1 | -1; e: Ast }[] }
  | { t: "mul"; f: Ast[]; explicit: boolean[] }
  | { t: "pow"; b: Ast; n: number }
  | { t: "div"; a: Ast; b: Ast }
  | { t: "grp"; e: Ast; br: "(" | "[" };

export type ParseResult = { ok: true; ast: Ast } | { ok: false; error: string };

type Tok = { k: "num"; v: number } | { k: "x" } | { k: "op"; v: string } | { k: "open"; v: "(" | "[" } | { k: "close"; v: ")" | "]" } | { k: "sq"; n: number };

const SUP: Record<string, number> = { "²": 2, "³": 3 };

function tokenize(src: string): Tok[] | string {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i++;
    } else if (/[0-9]/.test(c) || (c === "," || c === ".") && /[0-9]/.test(src[i + 1] ?? "")) {
      let j = i;
      while (j < src.length && /[0-9.,]/.test(src[j])) j++;
      out.push({ k: "num", v: parseFloat(src.slice(i, j).replace(",", ".")) });
      i = j;
    } else if (c === "x" || c === "X") {
      out.push({ k: "x" });
      i++;
    } else if ("+-−–".includes(c)) {
      out.push({ k: "op", v: c === "+" ? "+" : "-" });
      i++;
    } else if ("*×·".includes(c)) {
      out.push({ k: "op", v: "*" });
      i++;
    } else if (c === "/" || c === "÷") {
      out.push({ k: "op", v: "/" });
      i++;
    } else if (c === "^") {
      out.push({ k: "op", v: "^" });
      i++;
    } else if (c in SUP) {
      out.push({ k: "sq", n: SUP[c] });
      i++;
    } else if (c === "(" || c === "[") {
      out.push({ k: "open", v: c });
      i++;
    } else if (c === ")" || c === "]") {
      out.push({ k: "close", v: c });
      i++;
    } else {
      return `Je ne connais pas le caractère « ${c} ».`;
    }
  }
  return out;
}

class Parser {
  i = 0;
  toks: Tok[];
  constructor(toks: Tok[]) {
    this.toks = toks;
  }
  peek() {
    return this.toks[this.i];
  }
  fail(msg: string): never {
    throw new Error(msg);
  }
  expr(): Ast {
    const terms: { sign: 1 | -1; e: Ast }[] = [];
    let sign: 1 | -1 = 1;
    let t = this.peek();
    if (t?.k === "op" && (t.v === "+" || t.v === "-")) {
      sign = t.v === "-" ? -1 : 1;
      this.i++;
    }
    terms.push({ sign, e: this.term() });
    for (t = this.peek(); t?.k === "op" && (t.v === "+" || t.v === "-"); t = this.peek()) {
      this.i++;
      if (!this.peek() || this.peek().k === "close") this.fail(`Il manque un terme après « ${t.v === "-" ? "−" : "+"} ».`);
      terms.push({ sign: t.v === "-" ? -1 : 1, e: this.term() });
    }
    return terms.length === 1 && terms[0].sign === 1 ? terms[0].e : { t: "add", terms };
  }
  term(): Ast {
    const f: Ast[] = [this.power()];
    const explicit: boolean[] = [false];
    for (;;) {
      const t = this.peek();
      if (t?.k === "op" && t.v === "*") {
        this.i++;
        if (!this.peek() || this.peek().k === "close" || this.peek().k === "op") this.fail("Il manque un facteur après « × ».");
        f.push(this.power());
        explicit.push(true);
      } else if (t?.k === "op" && t.v === "/") {
        this.i++;
        if (!this.peek()) this.fail("Il manque un nombre après « / ».");
        const b = this.power();
        const a = f.length === 1 ? f[0] : { t: "mul" as const, f: [...f], explicit: [...explicit] };
        f.length = 0;
        explicit.length = 0;
        f.push({ t: "div", a, b });
        explicit.push(false);
      } else if (t && (t.k === "num" || t.k === "x" || t.k === "open")) {
        f.push(this.power());
        explicit.push(false);
      } else break;
    }
    return f.length === 1 ? f[0] : { t: "mul", f, explicit };
  }
  power(): Ast {
    let b = this.atom();
    for (;;) {
      const t = this.peek();
      if (t?.k === "sq") {
        this.i++;
        b = { t: "pow", b, n: t.n };
      } else if (t?.k === "op" && t.v === "^") {
        this.i++;
        const n = this.peek();
        if (n?.k !== "num" || !Number.isInteger(n.v)) this.fail("Après « ^ », écris un exposant entier.");
        this.i++;
        b = { t: "pow", b, n: n.v };
      } else break;
    }
    return b;
  }
  atom(): Ast {
    const t = this.peek();
    if (!t) this.fail("L'expression s'arrête trop tôt.");
    if (t.k === "num") {
      this.i++;
      return { t: "num", v: t.v };
    }
    if (t.k === "x") {
      this.i++;
      return { t: "var" };
    }
    if (t.k === "op" && t.v === "-") {
      // « 3 × −2 » : signe dans un facteur
      this.i++;
      return { t: "add", terms: [{ sign: -1, e: this.power() }] };
    }
    if (t.k === "open") {
      this.i++;
      if (this.peek()?.k === "close") this.fail("Les parenthèses sont vides.");
      const e = this.expr();
      const c = this.peek();
      if (!c || c.k !== "close") this.fail(t.v === "(" ? "Il manque une parenthèse fermante." : "Il manque un crochet fermant.");
      if ((t.v === "(") !== (c.v === ")")) this.fail(t.v === "(" ? "Une parenthèse est fermée par un crochet." : "Un crochet est fermé par une parenthèse.");
      this.i++;
      return { t: "grp", e, br: t.v };
    }
    if (t.k === "close") this.fail(t.v === ")" ? "Il y a une parenthèse fermante en trop." : "Il y a un crochet fermant en trop.");
    if (t.k === "sq") this.fail("Un exposant doit suivre un nombre, x ou une parenthèse.");
    return this.fail(`Il manque un terme avant « ${t.k === "op" ? t.v.replace("*", "×") : "?"} ».`);
  }
}

export function parse(src: string): ParseResult {
  if (!src.trim()) return { ok: false, error: "Écris une expression." };
  const toks = tokenize(src);
  if (typeof toks === "string") return { ok: false, error: toks };
  const p = new Parser(toks);
  try {
    const ast = p.expr();
    const rest = p.peek();
    if (rest) {
      if (rest.k === "close") return { ok: false, error: rest.v === ")" ? "Il y a une parenthèse fermante en trop." : "Il y a un crochet fermant en trop." };
      return { ok: false, error: "Je n'arrive pas à lire la fin de l'expression." };
    }
    return { ok: true, ast };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

/* ------------------------------------------------------------------ */
/* Polynômes en x                                                      */
/* ------------------------------------------------------------------ */

export type Poly = number[]; // coefficient de x^i à l'indice i

const EPS = 1e-9;

function trim(p: Poly): Poly {
  const q = p.map((c) => (Math.abs(c) < EPS ? 0 : Math.round(c * 1e9) / 1e9));
  while (q.length > 1 && q[q.length - 1] === 0) q.pop();
  return q.length ? q : [0];
}
const padd = (a: Poly, b: Poly, s = 1) => trim(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i] ?? 0) + s * (b[i] ?? 0)));
function pmul(a: Poly, b: Poly): Poly {
  const r = new Array(a.length + b.length - 1).fill(0);
  a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y)));
  return trim(r);
}
const degree = (p: Poly) => (p.length === 1 && p[0] === 0 ? -Infinity : p.length - 1);

export function toPoly(a: Ast): Poly {
  switch (a.t) {
    case "num":
      return [a.v];
    case "var":
      return [0, 1];
    case "grp":
      return toPoly(a.e);
    case "add":
      return a.terms.reduce<Poly>((acc, t) => padd(acc, toPoly(t.e), t.sign), [0]);
    case "mul":
      return a.f.reduce<Poly>((acc, f) => pmul(acc, toPoly(f)), [1]);
    case "pow": {
      let r: Poly = [1];
      const b = toPoly(a.b);
      for (let k = 0; k < Math.min(a.n, 12); k++) r = pmul(r, b);
      return r;
    }
    case "div": {
      const d = toPoly(a.b);
      const num = toPoly(a.a);
      return degree(d) <= 0 && d[0] !== 0 ? trim(num.map((c) => c / d[0])) : num;
    }
  }
}

export const samePoly = (a: Poly, b: Poly) => {
  const d = padd(a, b, -1);
  return d.length === 1 && d[0] === 0;
};

/* ------------------------------------------------------------------ */
/* Rendu                                                               */
/* ------------------------------------------------------------------ */

const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n: number) => String(n).split("").map((d) => SUPS[+d]).join("");
const fmtNum = (v: number) => String(Math.round(v * 1000) / 1000).replace(".", ",");

/** Écriture lisible d'une saisie : « (3x − 5)(3x + 5) », « (3x)² − 5² ». */
export function render(a: Ast): string {
  switch (a.t) {
    case "num":
      return fmtNum(a.v);
    case "var":
      return "x";
    case "grp":
      return a.br === "(" ? `(${render(a.e)})` : `[${render(a.e)}]`;
    case "pow":
      return `${render(a.b)}${sup(a.n)}`;
    case "div":
      return `${render(a.a)} / ${render(a.b)}`;
    case "add":
      return a.terms
        .map((t, i) => (i === 0 ? (t.sign < 0 ? `−${render(t.e)}` : render(t.e)) : `${t.sign < 0 ? " − " : " + "}${render(t.e)}`))
        .join("");
    case "mul":
      return a.f
        .map((f, i) => {
          const s = render(f);
          if (i === 0) return s;
          const prev = a.f[i - 1];
          // Juxtaposition naturelle : 3x, 2(x + 1), (x − 1)(x + 7) ; sinon « × ».
          const juxt = !a.explicit[i] && (f.t === "var" || f.t === "grp" || (f.t === "pow" && f.b.t !== "num")) && prev.t !== "pow";
          return juxt ? s : ` × ${s}`;
        })
        .join("");
  }
}

/** Écriture réduite d'un polynôme : « x² + 6x + 9 ». */
export function renderPoly(p: Poly): string {
  const parts: string[] = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const c = p[i];
    if (!c) continue;
    const abs = Math.abs(c);
    const coef = i > 0 && abs === 1 ? "" : fmtNum(abs);
    const term = `${coef}${i > 0 ? "x" : ""}${i > 1 ? sup(i) : ""}`;
    parts.push(parts.length ? `${c < 0 ? " − " : " + "}${term}` : `${c < 0 ? "−" : ""}${term}`);
  }
  return parts.join("") || "0";
}

/* ------------------------------------------------------------------ */
/* Formes                                                              */
/* ------------------------------------------------------------------ */

const strip = (a: Ast): Ast => (a.t === "grp" ? strip(a.e) : a);

/** Terme réduit : nombre, x, x^n, ou nombre × x^n. */
function isMonomial(a: Ast): boolean {
  if (a.t === "num" || a.t === "var") return true;
  if (a.t === "pow") return a.b.t === "var";
  if (a.t === "mul") return a.f.every((f) => f.t === "num" || f.t === "var" || (f.t === "pow" && f.b.t === "var")) && a.f.filter((f) => f.t === "num").length <= 1;
  return false;
}

/** Polynôme écrit sous forme réduite (somme de monômes de degrés différents). */
function isReducedSum(a: Ast): boolean {
  const s = strip(a);
  const terms = s.t === "add" ? s.terms.map((t) => t.e) : [s];
  if (!terms.every(isMonomial)) return false;
  const degs = terms.map((t) => degree(toPoly(t)));
  return new Set(degs).size === degs.length;
}

/** Facteur irréductible bien écrit : constante, monôme, ou (ax + b) réduit, éventuellement au carré. */
function isGoodFactor(a: Ast): boolean {
  if (a.t === "num" || a.t === "var") return true;
  if (a.t === "pow") return isGoodFactor(a.b);
  if (a.t === "grp") {
    const p = toPoly(a.e);
    return degree(p) <= 1 && isReducedSum(a.e);
  }
  if (a.t === "add") return a.terms.length === 1 && isGoodFactor(a.terms[0].e);
  return false;
}

/** Produit de facteurs du premier degré : « complètement factorisé ». */
export function isFactored(a: Ast): boolean {
  const s = a.t === "add" && a.terms.length === 1 && a.terms[0].sign === -1 ? a.terms[0].e : a;
  if (s.t === "mul") return s.f.every(isGoodFactor) && s.f.some((f) => degree(toPoly(f)) >= 1);
  if (s.t === "pow") return isGoodFactor(s.b) && s.b.t === "grp";
  return false;
}

function isSquare(a: Ast) {
  return a.t === "pow" && a.n === 2;
}

/** a² − b² écrit avec des carrés visibles : (3x)² − 5². */
function hasVisibleSquares(a: Ast) {
  return a.t === "add" && a.terms.length === 2 && a.terms[0].sign === 1 && a.terms[1].sign === -1 && isSquare(a.terms[0].e) && isSquare(a.terms[1].e);
}

/** a² ± 2ab + b² écrit avec le double produit visible. */
function hasSquareForm(a: Ast) {
  if (a.t !== "add" || a.terms.length !== 3) return false;
  const [t1, t2, t3] = a.terms;
  const mid = t2.e;
  const two = mid.t === "mul" && mid.f.some((f) => f.t === "num" && f.v === 2) && mid.f.length >= 2;
  return isSquare(t1.e) && isSquare(t3.e) && t3.sign === 1 && two;
}

/** A × [ … ] : facteur commun sorti, crochet pas encore réduit. */
function hasCommonFactorBracket(a: Ast) {
  if (a.t !== "mul") return false;
  return a.f.some((f) => f.t === "grp" && strip(f.e).t === "add" && !isReducedSum(f.e));
}

const hasMinusBeforeGroup = (a: Ast): boolean => {
  switch (a.t) {
    case "add":
      return a.terms.some((t) => (t.sign === -1 && (t.e.t === "grp" || t.e.t === "mul")) || hasMinusBeforeGroup(t.e));
    case "grp":
      return hasMinusBeforeGroup(a.e);
    case "mul":
      return a.f.some(hasMinusBeforeGroup);
    default:
      return false;
  }
};

/* ------------------------------------------------------------------ */
/* Vérification d'une étape                                            */
/* ------------------------------------------------------------------ */

export type StepCheck = {
  ok: boolean;
  /** "ok" vert, "warn" orange, "info" gris. */
  niveau: "ok" | "warn" | "info";
  regle: string;
  note?: string;
};

const TERM_NAMES = (i: number) => (i === 0 ? "le terme constant" : i === 1 ? "le terme en x" : `le terme en x${sup(i)}`);

export function checkStep(prev: Ast, cur: Ast): StepCheck {
  const pp = toPoly(prev);
  const pc = toPoly(cur);
  const sp = strip(prev);
  const sc = strip(cur);

  if (samePoly(pp, pc)) {
    if (render(prev) === render(cur)) return { ok: true, niveau: "info", regle: "Ligne identique", note: "Rien n'a changé : avance d'une étape." };
    if (isFactored(sc) && !isFactored(sp)) {
      if (hasVisibleSquares(sp) || (pp.length === 3 && pp[1] === 0 && pp[0] < 0 && pp[2] > 0)) return { ok: true, niveau: "ok", regle: "Identité a² − b² = (a − b)(a + b)" };
      if (sc.t === "pow" || (sc.t === "mul" && sc.f.some((f) => f.t === "pow" && f.b.t === "grp"))) {
        return { ok: true, niveau: "ok", regle: pp[1] < 0 ? "Identité a² − 2ab + b² = (a − b)²" : "Identité a² + 2ab + b² = (a + b)²" };
      }
      return { ok: true, niveau: "ok", regle: hasCommonFactorBracket(sp) ? "Réduction du crochet" : "Mise en facteur" };
    }
    if (hasCommonFactorBracket(sc)) return { ok: true, niveau: "ok", regle: "Mise en facteur" };
    if (hasVisibleSquares(sc) && !hasVisibleSquares(sp)) return { ok: true, niveau: "ok", regle: "Écriture sous la forme a² − b²" };
    if (hasSquareForm(sc) && !hasSquareForm(sp)) return { ok: true, niveau: "ok", regle: "Écriture sous la forme a² ± 2ab + b²" };
    if (isReducedSum(sc) && !isReducedSum(sp)) return { ok: true, niveau: "ok", regle: "Développement et réduction" };
    if (isFactored(sc) && isFactored(sp)) return { ok: true, niveau: "ok", regle: "Factorisation complétée" };
    return { ok: true, niveau: "info", regle: "Calcul juste" };
  }

  // Étape fausse : on cherche l'erreur la plus probable.
  const notes: string[] = [];
  const lead = pp.findIndex((c) => c !== 0);
  const ratio = lead >= 0 && pc[lead] ? pc[lead] / pp[lead] : NaN;
  const scaled = !Number.isNaN(ratio) && ratio !== 1 && samePoly(pc, pp.map((c) => c * ratio));

  if (scaled) {
    notes.push(`Tu as perdu un facteur constant : ta ligne vaut ${fmtNum(ratio)} fois la précédente.`);
  } else if (sc.t === "mul") {
    // Un facteur du premier degré juste (il divise la ligne précédente), mais le reste faux.
    const good = sc.f.find((f) => {
      const p = toPoly(f);
      if (degree(p) !== 1) return false;
      const root = -p[0] / p[1];
      return Math.abs(pp.reduce((acc, c, i) => acc + c * root ** i, 0)) < 1e-7;
    });
    if (good) {
      let n = `Le facteur ${render(good)} est bon, mais l'autre partie ne l'est pas.`;
      if (hasMinusBeforeGroup(sp)) n += " Attention au signe − devant une parenthèse : il change le signe de tous les termes.";
      notes.push(n);
    }
  }
  if (!notes.length && pp.length === 3 && pc.length === 3 && pp[0] === pc[0] && pp[2] === pc[2] && pc[1] !== pp[1]) {
    notes.push(!pc[1] ? "Tu as oublié le double produit 2ab." : pc[1] === -pp[1] ? "Erreur de signe sur le double produit." : "Vérifie le double produit 2ab.");
  }
  if (!notes.length && pc.length <= pp.length && pp.some((c, i) => c && !pc[i])) {
    notes.push("Il manque un terme : n'oublie pas le double produit 2ab.");
  }
  const diff = Array.from({ length: Math.max(pp.length, pc.length) }, (_, i) => i)
    .filter((i) => Math.abs((pp[i] ?? 0) - (pc[i] ?? 0)) > EPS)
    .reverse()
    .map(TERM_NAMES);
  notes.push(`En redéveloppant, ta ligne donne ${renderPoly(pc)} alors que la ligne précédente donne ${renderPoly(pp)}. Ce qui ne colle pas : ${diff.join(", ")}.`);
  return { ok: false, niveau: "warn", regle: "Étape fausse", note: notes.join(" ") };
}

/* ------------------------------------------------------------------ */
/* Jalons et bilan                                                     */
/* ------------------------------------------------------------------ */

export type Jalon = { id: string; texte: string; obligatoire?: boolean; test: (a: Ast) => boolean };

export const JALONS = {
  carres: (texte: string): Jalon => ({ id: "carres", texte, obligatoire: true, test: (a) => hasVisibleSquares(strip(a)) }),
  formeCarre: (texte: string): Jalon => ({ id: "forme-carre", texte, obligatoire: false, test: (a) => hasSquareForm(strip(a)) }),
  facteur: (texte: string, obligatoire = true): Jalon => ({ id: "facteur", texte, obligatoire, test: (a) => hasCommonFactorBracket(strip(a)) }),
  constante: (texte: string): Jalon => ({
    id: "constante",
    texte,
    obligatoire: true,
    test: (a) => {
      const s = strip(a);
      return s.t === "mul" && s.f.some((f) => f.t === "num") && s.f.some((f) => f.t === "grp" && degree(toPoly(f)) === 2);
    },
  }),
};

export function checkJalons(lines: Ast[], jalons: Jalon[]) {
  return jalons.map((j) => ({ jalon: j, atteint: lines.some((l) => j.test(l)) }));
}

export type Bilan = {
  etat: "ok" | "partial" | "no";
  points: { ok: boolean; texte: string }[];
};

/** @param lines lignes acceptées (la première est l'énoncé). */
export function analyseFinale(lines: Ast[], jalons: Jalon[]): Bilan {
  const last = lines[lines.length - 1];
  const fini = lines.length > 1 && isFactored(strip(last));
  const etapes = lines.length - 1;
  const js = checkJalons(lines.slice(1), jalons);
  const manquants = js.filter((j) => j.jalon.obligatoire && !j.atteint);
  const points = [
    { ok: etapes > 0, texte: etapes > 0 ? `${etapes === 1 ? "L'étape est juste" : `Les ${etapes} étapes sont justes`}.` : "Aucune étape écrite pour l'instant." },
    {
      ok: fini,
      texte: fini ? "La dernière ligne est complètement factorisée." : "La dernière ligne n'est pas encore un produit de facteurs du premier degré.",
    },
    ...js.map((j) => ({ ok: j.atteint, texte: j.jalon.texte })),
  ];
  return { etat: !fini ? "no" : manquants.length ? "partial" : "ok", points };
}

/* ------------------------------------------------------------------ */
/* Exercices                                                           */
/* ------------------------------------------------------------------ */

export type Exo = { id: string; titre: string; badge: string; depart: string; jalons: Jalon[]; indices: [string, string, string] };

export const EXOS: Record<string, Exo> = {
  "diff-carres": {
    id: "diff-carres",
    titre: "Factorise A = 9x² − 25",
    badge: "Identité a² − b²",
    depart: "9x²-25",
    jalons: [JALONS.carres("Écrire A sous la forme a² − b² avec des carrés visibles.")],
    indices: [
      "9x² et 25 sont des carrés : de quoi ?",
      "9x² = (3x)² et 25 = 5². Écris d'abord A = (3x)² − 5².",
      "a² − b² = (a − b)(a + b) avec a = 3x et b = 5.",
    ],
  },
  "carre-somme": {
    id: "carre-somme",
    titre: "Factorise A = x² + 6x + 9",
    badge: "Identité (a + b)²",
    depart: "x²+6x+9",
    jalons: [JALONS.formeCarre("Faire apparaître a² + 2ab + b².")],
    indices: ["Repère deux carrés parmi les trois termes.", "x² = x² et 9 = 3². Le double produit vaut 2 × x × 3 = 6x.", "a² + 2ab + b² = (a + b)² avec a = x et b = 3."],
  },
  "carre-diff": {
    id: "carre-diff",
    titre: "Factorise A = 4x² − 12x + 9",
    badge: "Identité (a − b)²",
    depart: "4x²-12x+9",
    jalons: [JALONS.formeCarre("Faire apparaître a² − 2ab + b².")],
    indices: ["Le terme du milieu est négatif : pense à (a − b)².", "4x² = (2x)² et 9 = 3². 2 × 2x × 3 = 12x.", "a² − 2ab + b² = (a − b)² avec a = 2x et b = 3."],
  },
  "facteur-monome": {
    id: "facteur-monome",
    titre: "Factorise A = 6x² + 9x",
    badge: "Facteur commun",
    depart: "6x²+9x",
    jalons: [],
    indices: ["Qu'ont en commun 6x² et 9x ?", "Les deux termes sont divisibles par 3 et par x.", "6x² + 9x = 3x × 2x + 3x × 3 = 3x(…)."],
  },
  "facteur-expression": {
    id: "facteur-expression",
    titre: "Factorise A = (x + 2)(3x − 1) + (x + 2)(x + 5)",
    badge: "Facteur commun",
    depart: "(x+2)(3x-1)+(x+2)(x+5)",
    jalons: [JALONS.facteur("Sortir le facteur commun (x + 2) avec des crochets.")],
    indices: ["Un facteur apparaît deux fois : lequel ?", "Écris A = (x + 2)[(3x − 1) + (x + 5)].", "Réduis le crochet : 3x − 1 + x + 5."],
  },
  "piege-signe": {
    id: "piege-signe",
    titre: "Factorise A = (x − 1)(2x + 3) − (x − 1)(x − 4)",
    badge: "Facteur commun · piège du signe",
    depart: "(x-1)(2x+3)-(x-1)(x-4)",
    jalons: [JALONS.facteur("Sortir le facteur commun (x − 1) avec des crochets.")],
    indices: [
      "Le facteur commun est (x − 1).",
      "A = (x − 1)[(2x + 3) − (x − 4)]. Attention au signe − devant la parenthèse !",
      "−(x − 4) = −x + 4. Le crochet vaut donc 2x + 3 − x + 4.",
    ],
  },
  "diff-carres-expr": {
    id: "diff-carres-expr",
    titre: "Factorise A = (x + 1)² − 16",
    badge: "Identité a² − b²",
    depart: "(x+1)²-16",
    jalons: [JALONS.carres("Écrire A sous la forme a² − b² avec des carrés visibles.")],
    indices: ["16 est un carré.", "A = (x + 1)² − 4². Ici a = x + 1 et b = 4.", "(a − b)(a + b) = (x + 1 − 4)(x + 1 + 4), puis réduis."],
  },
  "deux-temps": {
    id: "deux-temps",
    titre: "Factorise A = 2x² − 8",
    badge: "Factorisation en deux temps",
    depart: "2x²-8",
    jalons: [JALONS.constante("Sortir d'abord le facteur 2.")],
    indices: ["Les deux termes sont divisibles par 2.", "A = 2(x² − 4). Et x² − 4, c'est… ?", "x² − 4 = x² − 2² = (x − 2)(x + 2)."],
  },
};
