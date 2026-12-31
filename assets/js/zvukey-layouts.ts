export const layouts = {
  yasherty: { rows: ["яшертыуиопэ", "асдфгчйклжщ", "зхцвбнмью"], example: "привет", label: "Фонетика" },
  yaverty: { rows: ["явертыуиопш", "асдфгхйклчщ", "зьцжбнмэю"], example: "привет", label: "Фонетика" },
  translit: { rows: ["qwertyuiop", "asdfghjkl'", "zxcvbnm"], example: "shchuka", label: "Транслит" },
  russian: { rows: ["йцукенгшщзх", "фывапролджэ", "ячсмитьбю"], example: "привет", label: "Русский" },
  english: { rows: ["qwertyuiop", "asdfghjkl", "zxcvbnm"], example: "hello", label: "English" },
} as const;

export type Layout = keyof typeof layouts;
export const positions = ["qwertyuiop[", "asdfghjkl;'", "zxcvbnm,."];
export const hold: Record<string, string> = { е: "ё", ь: "ъ" };

// The iPhone shows Cyrillic key faces on all three direct Russian layouts.
// Physical QWERTY positions are only for the browser's keydown handler.
const englishHints = ["1234567890", "@#$%&-():", "\"',.!?/"];
export function keyLegend(layout: Layout, row: number, column: number) {
  const face = layouts[layout].rows[row][column];
  const lang = layout === "english" || layout === "translit" ? "en" : "ru";
  const alternate = layout === "english" ? englishHints[row][column] : hold[face];
  const hint = layout === "translit" ? transliterate(face)?.text : layout === "english" ? alternate : undefined;
  return { face, lang, alternate, hint };
}

// Only the current combination can change. Keep its intermediate forms for Backspace.
export type Composition = { keys: string; text: string; previous?: Composition };

const letters: Record<string, string> = {
  q: "я", w: "в", e: "е", r: "р", t: "т", y: "ы", u: "у", i: "и", o: "о", p: "п",
  a: "а", s: "с", d: "д", f: "ф", g: "г", h: "х", j: "й", k: "к", l: "л", "'": "ь",
  z: "з", x: "х", c: "ц", v: "в", b: "б", n: "н", m: "м",
};
const combinations: Record<string, string> = {
  sh: "ш", zh: "ж", ch: "ч", shch: "щ", kh: "х", ts: "ц",
  ya: "я", yu: "ю", yo: "ё", ye: "е", eh: "э", "''": "ъ",
};

export function transliterate(key: string, preceding?: string, active?: Composition): Composition | undefined {
  const lower = key.toLowerCase();
  if (lower.length !== 1 || !letters[lower]) return;
  const capital = key !== lower;
  if (active) {
    const keys = active.keys + lower;
    const combined = combinations[keys];
    if (combined) {
      const text = active.text[0] === active.text[0].toUpperCase() ? combined.toUpperCase() : combined;
      return { keys, text, previous: active };
    }
    // Show ц until the last h turns shch into щ. Without the first h, sch gives сч.
    if (keys === "shc") return { keys, text: active.text + (capital ? "Ц" : "ц"), previous: active };
  }
  const letter = lower === "y" && preceding && "аеёиоуыэюя".includes(preceding.toLowerCase()) ? "й" : letters[lower];
  return { keys: lower, text: capital ? letter.toUpperCase() : letter };
}

export function mapKey(layout: Layout, key: string): string {
  if (key.length !== 1 || layout === "translit") return key;
  const lower = key.toLowerCase();
  for (const [i, row] of positions.entries()) {
    const letter = layouts[layout].rows[i][row.indexOf(lower)];
    if (letter) return key === lower ? letter : letter.toUpperCase();
  }
  return key;
}

export type RussianLayout = Exclude<Layout, "english" | "translit">;

const identifier = /[<>@#\\/_{}=\x60]|[\p{L}\p{N}\p{M}]\.\p{L}/u;
const unsupportedCharacter = /(?![\n\u200d])[\p{Cc}\p{Cf}]|\p{L}\p{M}/u;

// Fix Layout pairs letter keys only. The extra Russian keys on the right
// have no English counterpart, even when a physical keyboard can type them.
export function fixLayout(layout: RussianLayout, text: string): string | undefined {
  if (text.length > 240 || !/\p{L}/u.test(text)) return;
  if (identifier.test(text) || unsupportedCharacter.test(text)) return;
  const english = layouts.english.rows.join("");
  const russian = layouts.english.rows.map((row, i) => layouts[layout].rows[i].slice(0, row.length)).join("");
  const [source, target] = /[a-zA-Z]/.test(text) ? [english, russian] : [russian, english];
  const from = source + source.toUpperCase();
  const to = target + target.toUpperCase();
  let result = "";
  for (const key of text) {
    const index = from.indexOf(key);
    if (index === -1 && /\p{L}/u.test(key)) return;
    result += index === -1 ? key : to[index];
  }
  return result;
}
