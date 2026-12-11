import { TOPICS } from "./equations";
import type { EquationEntry, Topic } from "./types";

export { TOPICS };
export type { EquationEntry, Topic };

/** Every equation in topic order, with its topic and section attached. */
export const ALL: EquationEntry[] = TOPICS.flatMap((topic) =>
  topic.sections.flatMap((s) => s.items.map((e) => ({ ...e, topic, section: s.name }))),
);

export const BY_ID: Record<string, EquationEntry> = Object.fromEntries(ALL.map((e) => [e.id, e]));

export function itemsInTopic(n: number): EquationEntry[] {
  return ALL.filter((e) => e.topic.n === n);
}
