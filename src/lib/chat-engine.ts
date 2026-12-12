import { entries, fallback, type ChatEntry } from "@/content/chatbot";

export type ChatAnswer = { entry?: ChatEntry; answer: string; score: number } & Pick<
  ChatEntry,
  "ctas" | "replies"
>;

const MIN_SCORE = 2;

function tokens(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

function stem(word: string): string {
  return word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word;
}

function score(entry: ChatEntry, words: string[], padded: string): number {
  const set = new Set(words.flatMap((w) => [w, stem(w)]));
  if (entry.not?.some((w) => set.has(w))) return 0;
  if (entry.needs && !entry.needs.some((w) => set.has(w))) return 0;

  let total = 0;
  const counted = new Set<string>(); // "course" and "courses" count once, not twice
  for (const keyword of entry.keywords) {
    const k = tokens(keyword);
    if (k.length === 0) continue;
    const id = k.map(stem).join(" ");
    if (counted.has(id)) continue;
    if (k.length > 1) {
      if (padded.includes(` ${k.join(" ")} `)) {
        total += 3 + k.length;
        counted.add(id);
      }
    } else if (set.has(k[0]) || set.has(stem(k[0]))) {
      total += 2;
      counted.add(id);
    }
  }
  return total;
}

/** Finds the best answer for a visitor's text. Everything runs in the browser. */
export function findAnswer(input: string): ChatAnswer {
  const words = tokens(input);
  if (words.length === 0) return { ...fallback, score: 0 };
  const padded = ` ${words.join(" ")} `;

  let best: ChatEntry | undefined;
  let bestScore = 0;
  for (const entry of entries) {
    const s = score(entry, words, padded);
    if (s > bestScore) {
      best = entry;
      bestScore = s;
    }
  }
  if (!best || bestScore < MIN_SCORE) return { ...fallback, score: 0 };
  return {
    entry: best,
    answer: best.answer,
    ctas: best.ctas,
    replies: best.replies,
    score: bestScore,
  };
}
