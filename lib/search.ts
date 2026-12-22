const IGNORED = new Set(["in", "at", "the", "and", "near", "of", "a"]);

export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f.'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    // "T. Nagar", "T.Nagar", "t nagar" and "tnagar" are one place.
    .replace(/\bt nagar\b/g, "tnagar")
    .trim();
}

// Edits needed to turn one word into the other, giving up once it passes the limit.
function isClose(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return false;
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    if (Math.min(...next) > limit) return false;
    row = next;
  }
  return row[b.length] <= limit;
}

// Returns a function that gives the positions of the texts containing every word of a query, in any order.
export function createSearch(texts: string[]) {
  const entries = texts.map((text) => {
    const words = normalize(text).split(" ");
    // The text run together from each word on, so "annanagar" finds "Anna Nagar" but "tnagar" skips "Besant Nagar".
    return { words, joined: words.map((_, index) => words.slice(index).join("")) };
  });
  const vocabulary = [...new Set(entries.flatMap((entry) => entry.words))];

  const find = (word: string) => {
    const hits = new Set<number>();
    // "cafes" should find "café"; short words keep their last letter.
    const stem = word.length > 4 ? word.replace(/s$/, "") : word;
    entries.forEach(({ joined }, index) => {
      if (joined.some((item) => item.startsWith(stem))) hits.add(index);
    });
    // Only a word found nowhere is treated as a typo.
    if (hits.size === 0 && word.length >= 5) {
      const close = new Set(vocabulary.filter((item) => isClose(word, item, word.length >= 8 ? 2 : 1)));
      entries.forEach(({ words }, index) => words.some((item) => close.has(item)) && hits.add(index));
    }
    return hits;
  };

  return (query: string) => {
    const words = normalize(query).split(" ").filter((word) => word && !IGNORED.has(word));
    const found = words.map(find);
    return new Set([...texts.keys()].filter((index) => found.every((hits) => hits.has(index))));
  };
}
