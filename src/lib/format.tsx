import type { ReactNode } from "react";

/**
 * Turns equation shorthand into formatted chemistry:
 *   H2SO4 -> H₂SO₄ (digits after a letter, ")" or "]" become subscripts)
 *   Fe^3+ -> Fe³⁺, e^- -> e⁻, M^+• -> M⁺•, 10^-14 -> 10⁻¹⁴ (charges and powers)
 *   _n    -> subscript n
 *   ->    -> →,  <=> -> ⇌
 */
export function Chem({ text }: { text: string }) {
  return <>{formatChem(text)}</>;
}

const SUP = /^\^([0-9]+[+-]|[+-][0-9]+|[0-9]+|[+-])(•)?/;

export function formatChem(raw: string): ReactNode[] {
  const s = raw.replace(/<=>/g, "⇌").replace(/->/g, "→");
  const out: ReactNode[] = [];
  let buf = "";
  let key = 0;
  const flush = () => {
    if (buf) {
      out.push(buf);
      buf = "";
    }
  };

  let i = 0;
  while (i < s.length) {
    const ch = s[i];

    if (ch === "^") {
      const m = SUP.exec(s.slice(i));
      if (m) {
        flush();
        const body = m[1].replace(/-/g, "−") + (m[2] ?? "");
        out.push(<sup key={key++}>{body}</sup>);
        i += m[0].length;
        continue;
      }
    }

    if (ch === "_") {
      let j = i + 1;
      while (j < s.length && /[A-Za-z0-9]/.test(s[j])) j++;
      if (j > i + 1) {
        flush();
        out.push(<sub key={key++}>{s.slice(i + 1, j)}</sub>);
        i = j;
        continue;
      }
    }

    if (/[0-9]/.test(ch) && i > 0 && /[A-Za-z)\]]/.test(s[i - 1])) {
      let j = i;
      while (j < s.length && /[0-9]/.test(s[j])) j++;
      flush();
      out.push(<sub key={key++}>{s.slice(i, j)}</sub>);
      i = j;
      continue;
    }

    buf += ch;
    i++;
  }
  flush();
  return out;
}
