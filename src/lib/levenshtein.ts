// Saisie tolérante du « mot juste », sans IA (cf. spec § 6.1).

export function levenshtein(a: string, b: string) {
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

/** Minuscules, accents retirés, espaces en trop retirés, article « un / une » initial ignoré. */
export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(un|une|des|les|la|le) /, "");
}

export type WordVerdict =
  | { k: "exact" }
  | { k: "presque"; attendu: string }
  | { k: "confusion"; message: string }
  | { k: "faux" };

export function checkWord(input: string, attendu: string, confusions: Record<string, string> = {}): WordVerdict {
  const got = normalize(input);
  const want = normalize(attendu);
  if (!got) return { k: "faux" };
  if (got === want) return { k: "exact" };
  for (const [mot, message] of Object.entries(confusions)) {
    if (got === normalize(mot) || (normalize(mot).length >= 6 && levenshtein(got, normalize(mot)) <= 1)) {
      return { k: "confusion", message };
    }
  }
  if (want.length >= 6 && levenshtein(got, want) <= 2) return { k: "presque", attendu };
  return { k: "faux" };
}
