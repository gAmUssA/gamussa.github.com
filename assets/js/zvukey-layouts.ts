export const layouts = {
  yasherty: { rows: ["яшертыуиопэ", "асдфгчйклжщ", "зхцвбнмью"], example: "privet", label: "Фонетика" },
  yaverty: { rows: ["явертыуиопш", "асдфгхйклчщ", "зьцжбнмэю"], example: "priwet", label: "Фонетика" },
  russian: { rows: ["йцукенгшщзх", "фывапролджэ", "ячсмитьбю"], example: "ghbdtn", label: "Русский" },
  english: { rows: ["qwertyuiop", "asdfghjkl", "zxcvbnm"], example: "hello", label: "English" },
} as const;

export type Layout = keyof typeof layouts;
export const positions = ["qwertyuiop[", "asdfghjkl;'", "zxcvbnm,."];
export const hold: Record<string, string> = { е: "ё", ь: "ъ" };

export function mapKey(layout: Layout, key: string): string {
  if (key.length !== 1) return key;
  const lower = key.toLowerCase();
  for (const [i, row] of positions.entries()) {
    const letter = layouts[layout].rows[i][row.indexOf(lower)];
    if (letter) return key === lower ? letter : letter.toUpperCase();
  }
  return key;
}
