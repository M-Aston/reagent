export interface Equation {
  /** Stable id. Progress is stored by this, so never change it once published. */
  id: string;
  /** The question: what reaction to write. */
  q: string;
  /** The answer equation, in the shorthand described in equations.ts. */
  a: string;
  /** Reagents and conditions (optional). */
  c?: string;
  /** Notes: observations, explanations, alternatives (optional). */
  n?: string;
}

export interface Section {
  name: string;
  items: Equation[];
}

export interface Topic {
  /** Topic number as in the ChemRevise Edexcel guides (1–19). */
  n: number;
  title: string;
  /** 1 = Year 1 / AS content (topics 1–10), 2 = Year 2 (topics 11–19). */
  year: 1 | 2;
  sections: Section[];
}

/** An equation with its topic and section attached, for flat lists. */
export interface EquationEntry extends Equation {
  topic: Topic;
  section: string;
}
