/**
 * Caret helpers for typing equations in shorthand (see format.tsx).
 *
 * The text is split into chemistry tokens: element symbols (Ca, Cl), numbers,
 * charges (^2+), state symbols ((aq)), arrows (->, <=>), [O]/[H] and single
 * characters. "Stops" are the edges of those tokens, so jumping moves one
 * element at a time: in "CaCl2|" one jump left lands at "CaCl|2", then "Ca|Cl2".
 */
const TOKEN = /<=>|->|\^(?:[0-9]+[+-]|[+-][0-9]+|[0-9]+|[+-])•?|\((?:aq|s|l|g)\)|\[[OH]\]|[A-Z][a-z]?|[0-9]+|\s+|./g;

export function stops(text: string): number[] {
  const set = new Set<number>([0, text.length]);
  for (const m of text.matchAll(TOKEN)) {
    if (/^\s+$/.test(m[0])) continue;
    set.add(m.index!);
    set.add(m.index! + m[0].length);
  }
  return [...set].sort((a, b) => a - b);
}

export function prevStop(text: string, pos: number): number {
  const s = stops(text).filter((p) => p < pos);
  return s.length ? s[s.length - 1] : 0;
}

export function nextStop(text: string, pos: number): number {
  return stops(text).find((p) => p > pos) ?? text.length;
}

export interface Edit {
  value: string;
  caret: number;
}

/** Insert text at the selection, replacing it. */
export function insertAt(value: string, start: number, end: number, text: string): Edit {
  return { value: value.slice(0, start) + text + value.slice(end), caret: start + text.length };
}

/** Insert an operator such as +, -> or <=> with single spaces either side. */
export function insertOperator(value: string, start: number, end: number, op: string): Edit {
  const left = value.slice(0, start);
  const right = value.slice(end);
  const before = left === "" || left.endsWith(" ") ? "" : " ";
  const after = right.startsWith(" ") ? "" : " ";
  const text = before + op + after;
  const caret = start + text.length + (right.startsWith(" ") ? 1 : 0);
  return { value: left + text + right, caret };
}

/** Delete the selection, or the whole token before the caret (e.g. all of "->" or "^2+"). */
export function deleteToken(value: string, start: number, end: number): Edit {
  if (start !== end) return { value: value.slice(0, start) + value.slice(end), caret: start };
  if (start === 0) return { value, caret: 0 };
  const all = stops(value).filter((p) => p < start);
  let i = all.length - 1;
  let from = all[i] ?? 0;
  // Don't stop on whitespace alone: take the token before it too.
  while (i > 0 && value.slice(from, start).trim() === "") from = all[--i];
  if (value.slice(from, start).trim() === "") from = 0;
  return { value: value.slice(0, from) + value.slice(start), caret: from };
}
