/**
 * Progress storage and spaced-repetition scheduling.
 *
 * Progress lives in the browser's localStorage, so each person and each browser
 * has their own record and nothing is stored on a server. To move progress
 * between devices, export it (file or code) and import it on the other device;
 * imports merge, keeping the most recent result for each equation.
 */
import { ALL, BY_ID, type EquationEntry } from "../data";

export type Grade = 0 | 1 | 2; // 0 = didn't know, 1 = nearly, 2 = knew it

export interface ItemRecord {
  /** Times answered. */
  seen: number;
  /** Times graded "knew it". */
  right: number;
  /** Most recent grade. */
  last: Grade;
  /** When last answered (ms since epoch). */
  lastAt: number;
  /** Leitner box 0–5: how well established this is. */
  box: number;
  /** When it is next due (ms since epoch). */
  due: number;
}

export interface Settings {
  /** An answered equation counts as stale after this many days without review. */
  staleDays: number;
  /** Topics included in "review" and "learn new" (e.g. only those taught so far). */
  activeTopics: number[];
}

export interface Progress {
  v: 1;
  items: Record<string, ItemRecord>;
  settings: Settings;
  /** Reviews per day, keyed YYYY-MM-DD (local time). */
  daily: Record<string, { r: number; c: number }>;
  /** Last time anything changed (for merging). */
  updatedAt: number;
}

export type Status = "new" | "review" | "known";

export const STORAGE_KEY = "reagent.progress.v1";
export const DAY = 24 * 60 * 60 * 1000;
/** Days until next review for each box after a "knew it". */
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];

export function emptyProgress(): Progress {
  return {
    v: 1,
    items: {},
    settings: { staleDays: 14, activeTopics: Array.from({ length: 19 }, (_, i) => i + 1) },
    daily: {},
    updatedAt: 0,
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return sanitize(JSON.parse(raw));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* storage full or disabled: keep working in memory */
  }
}

/** Accepts anything that looks like saved progress; throws if it clearly isn't. */
export function sanitize(input: unknown): Progress {
  if (!input || typeof input !== "object") throw new Error("Not a progress file");
  const obj = input as Partial<Progress>;
  if (obj.v !== 1 || typeof obj.items !== "object" || obj.items === null) {
    throw new Error("Not a Reagent progress file");
  }
  const base = emptyProgress();
  const items: Record<string, ItemRecord> = {};
  for (const [id, r] of Object.entries(obj.items)) {
    if (!r || typeof r !== "object") continue;
    const rec = r as ItemRecord;
    if (typeof rec.lastAt !== "number") continue;
    items[id] = {
      seen: Number(rec.seen) || 0,
      right: Number(rec.right) || 0,
      last: ([0, 1, 2].includes(rec.last) ? rec.last : 0) as Grade,
      lastAt: rec.lastAt,
      box: Math.max(0, Math.min(5, Number(rec.box) || 0)),
      due: Number(rec.due) || rec.lastAt,
    };
  }
  const s = obj.settings ?? base.settings;
  return {
    v: 1,
    items,
    settings: {
      staleDays: [7, 14, 30, 60].includes(s.staleDays) ? s.staleDays : 14,
      activeTopics: Array.isArray(s.activeTopics)
        ? s.activeTopics.filter((n) => Number.isInteger(n) && n >= 1 && n <= 19)
        : base.settings.activeTopics,
    },
    daily: typeof obj.daily === "object" && obj.daily ? obj.daily : {},
    updatedAt: Number(obj.updatedAt) || 0,
  };
}

/** Merge two progress records, keeping the most recent answer for each equation. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const items = { ...a.items };
  for (const [id, rec] of Object.entries(b.items)) {
    const mine = items[id];
    if (!mine || rec.lastAt > mine.lastAt) items[id] = rec;
  }
  const daily = { ...a.daily };
  for (const [d, v] of Object.entries(b.daily)) {
    const mine = daily[d];
    // The same day's count may exist on both devices; take the larger rather than double count.
    daily[d] = mine ? { r: Math.max(mine.r, v.r), c: Math.max(mine.c, v.c) } : v;
  }
  const settings = b.updatedAt > a.updatedAt ? b.settings : a.settings;
  return { v: 1, items, settings, daily, updatedAt: Date.now() };
}

export function dayKey(t: number) {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Apply a grade to one equation and return the new progress. */
export function applyGrade(p: Progress, id: string, grade: Grade, now = Date.now()): Progress {
  const prev = p.items[id];
  let box = prev?.box ?? 0;
  let due: number;
  if (grade === 2) {
    box = Math.min(box + 1, 5);
    due = now + BOX_DAYS[box] * DAY;
  } else if (grade === 1) {
    box = Math.max(box - 1, 1);
    due = now + DAY;
  } else {
    box = 0;
    due = now;
  }
  const rec: ItemRecord = {
    seen: (prev?.seen ?? 0) + 1,
    right: (prev?.right ?? 0) + (grade === 2 ? 1 : 0),
    last: grade,
    lastAt: now,
    box,
    due,
  };
  const k = dayKey(now);
  const today = p.daily[k] ?? { r: 0, c: 0 };
  return {
    ...p,
    items: { ...p.items, [id]: rec },
    daily: { ...p.daily, [k]: { r: today.r + 1, c: today.c + (grade === 2 ? 1 : 0) } },
    updatedAt: now,
  };
}

export function statusOf(rec: ItemRecord | undefined): Status {
  if (!rec) return "new";
  return rec.last === 2 ? "known" : "review";
}

export function isStale(rec: ItemRecord | undefined, staleDays: number, now = Date.now()) {
  return !!rec && now - rec.lastAt > staleDays * DAY;
}

export function isDue(rec: ItemRecord | undefined, staleDays: number, now = Date.now()) {
  if (!rec) return false;
  // "Didn't know" is due immediately (due = now); "nearly" the next day; "knew it" per its box.
  return rec.due <= now || isStale(rec, staleDays, now);
}

export interface Counts {
  total: number;
  known: number;
  review: number;
  fresh: number;
  stale: number;
  due: number;
}

export function countItems(p: Progress, items: EquationEntry[], now = Date.now()): Counts {
  const c: Counts = { total: items.length, known: 0, review: 0, fresh: 0, stale: 0, due: 0 };
  for (const e of items) {
    const rec = p.items[e.id];
    const st = statusOf(rec);
    if (st === "known") c.known++;
    else if (st === "review") c.review++;
    else c.fresh++;
    if (isStale(rec, p.settings.staleDays, now)) c.stale++;
    if (isDue(rec, p.settings.staleDays, now)) c.due++;
  }
  return c;
}

/**
 * The review queue: wrong/nearly first (oldest first), then overdue, then stale,
 * limited to the active topics.
 */
export function reviewQueue(p: Progress, now = Date.now()): EquationEntry[] {
  const active = new Set(p.settings.activeTopics);
  const rank = (e: EquationEntry) => {
    const r = p.items[e.id]!;
    if (r.last === 0) return 0;
    if (r.last === 1) return 1;
    if (r.due <= now) return 2;
    return 3;
  };
  return ALL.filter((e) => active.has(e.topic.n) && isDue(p.items[e.id], p.settings.staleDays, now)).sort(
    (a, b) => rank(a) - rank(b) || p.items[a.id]!.lastAt - p.items[b.id]!.lastAt,
  );
}

export function knownIds(p: Progress) {
  return Object.keys(p.items).filter((id) => BY_ID[id]);
}

/** Progress as a compact text code for copying between devices. */
export function toCode(p: Progress): string {
  const json = JSON.stringify(p);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return "RGT1." + btoa(bin);
}

export function fromCode(code: string): Progress {
  const trimmed = code.trim().replace(/\s+/g, "");
  if (!trimmed.startsWith("RGT1.")) throw new Error("That doesn't look like a Reagent progress code.");
  const bin = atob(trimmed.slice(5));
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return sanitize(JSON.parse(new TextDecoder().decode(bytes)));
}

export function relativeDays(t: number, now = Date.now()): string {
  const days = Math.floor((now - t) / DAY);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.round(days / 30);
  return months === 1 ? "a month ago" : `${months} months ago`;
}

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
