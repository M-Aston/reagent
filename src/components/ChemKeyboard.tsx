import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { deleteToken, insertAt, insertOperator, nextStop, prevStop, type Edit } from "../lib/caret";
import { Chem } from "../lib/format";

/**
 * A slim symbol bar for phones. It docks on top of the phone's own keyboard
 * while the answer box is focused, so letters and numbers still come from the
 * normal keyboard and the bar adds only what's awkward to type.
 */
interface Key {
  label: string;
  /** A charge key: drawn as a placeholder with the charge raised after it (◌²⁺). */
  sup?: boolean;
  aria: string;
  run: (v: string, s: number, e: number) => Edit;
}

const op = (o: string) => (v: string, s: number, e: number) => insertOperator(v, s, e, o);
const ins = (t: string) => (v: string, s: number, e: number) => insertAt(v, s, e, t);

const KEYS: Key[] = [
  { label: "→", aria: "Reaction arrow", run: op("->") },
  { label: "⇌", aria: "Equilibrium arrow", run: op("<=>") },
  { label: "+", aria: "Plus", run: op("+") },
  { label: "+", sup: true, aria: "Charge plus", run: ins("^+") },
  { label: "−", sup: true, aria: "Charge minus", run: ins("^-") },
  { label: "2+", sup: true, aria: "Charge 2 plus", run: ins("^2+") },
  { label: "2−", sup: true, aria: "Charge 2 minus", run: ins("^2-") },
  { label: "3+", sup: true, aria: "Charge 3 plus", run: ins("^3+") },
  { label: "e⁻", aria: "Electron", run: ins("e^-") },
  { label: "(aq)", aria: "State aqueous", run: ins("(aq)") },
  { label: "(s)", aria: "State solid", run: ins("(s)") },
  { label: "(l)", aria: "State liquid", run: ins("(l)") },
  { label: "(g)", aria: "State gas", run: ins("(g)") },
  { label: "(", aria: "Open bracket", run: ins("(") },
  { label: ")", aria: "Close bracket", run: ins(")") },
  { label: "[", aria: "Open square bracket", run: ins("[") },
  { label: "]", aria: "Close square bracket", run: ins("]") },
  { label: "½", aria: "One half", run: ins("½") },
  { label: "[O]", aria: "Oxidising agent [O]", run: ins("[O]") },
  { label: "[H]", aria: "Reducing agent [H]", run: ins("[H]") },
  { label: "=", aria: "Double bond", run: ins("=") },
  { label: "•", aria: "Radical dot", run: ins("•") },
];

/** True on phones and tablets (touch as the main input). */
export function useCoarsePointer() {
  const query = "(pointer: coarse)";
  const [coarse, setCoarse] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setCoarse(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return coarse;
}

/** Distance from the bottom of the layout viewport to the top of the on-screen keyboard. */
function useKeyboardOffset(active: boolean) {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    const update = () => setOffset(Math.max(0, window.innerHeight - vv.height - vv.offsetTop));
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [active]);
  return offset;
}

export default function ChemKeyboard({
  inputRef,
  value,
  onChange,
  open,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (v: string) => void;
  open: boolean;
}) {
  const offset = useKeyboardOffset(open);
  const pendingCaret = useRef<number | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Put the caret where an edit left it, once React has updated the input.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (el && pendingCaret.current !== null) {
      el.setSelectionRange(pendingCaret.current, pendingCaret.current);
      pendingCaret.current = null;
    }
  }, [value, inputRef]);

  // Keep the end of a long answer visible in the preview line.
  useEffect(() => {
    const p = previewRef.current;
    if (p) p.scrollLeft = p.scrollWidth;
  }, [value]);

  // Keep the answer box visible above the bar when the keyboard opens.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      const el = inputRef.current;
      const bar = barRef.current;
      if (!el || !bar) return;
      const gap = el.getBoundingClientRect().bottom + 12 - bar.getBoundingClientRect().top;
      if (gap > 0) window.scrollBy({ top: gap, behavior: "smooth" });
    }, 350);
    return () => clearTimeout(t);
  }, [open, offset, inputRef]);

  if (!open) return null;

  const apply = (edit: (v: string, s: number, e: number) => Edit) => {
    const el = inputRef.current;
    if (!el) return;
    const s = el.selectionStart ?? value.length;
    const e = el.selectionEnd ?? s;
    const next = edit(value, s, e);
    if (next.value === value) {
      el.setSelectionRange(next.caret, next.caret);
    } else {
      pendingCaret.current = next.caret;
      onChange(next.value);
    }
    el.focus();
  };

  const move = (dir: -1 | 1) =>
    apply((v, s, e) => {
      const pos = dir < 0 ? prevStop(v, s) : nextStop(v, e);
      return { value: v, caret: pos };
    });

  // Pressing a key must not take focus from the answer box, or the phone keyboard closes.
  const keep = (ev: { preventDefault: () => void }) => ev.preventDefault();

  return (
    <div
      ref={barRef}
      className="chemkb"
      style={{ bottom: offset }}
      onMouseDown={keep}
      role="toolbar"
      aria-label="Chemistry symbols"
    >
      {value.trim() && (
        <div className="chemkb-preview" ref={previewRef} aria-hidden="true">
          <Chem text={value} />
        </div>
      )}
      <div className="chemkb-row">
        <button type="button" tabIndex={-1} className="chemkb-key chemkb-nav" aria-label="Jump left one element" onPointerDown={keep} onClick={() => move(-1)}>
          <Arrow dir="left" />
        </button>
        <button type="button" tabIndex={-1} className="chemkb-key chemkb-nav" aria-label="Jump right one element" onPointerDown={keep} onClick={() => move(1)}>
          <Arrow dir="right" />
        </button>
        <div className="chemkb-scroll">
          {KEYS.map((k) => (
            <button key={k.aria} type="button" tabIndex={-1} className={k.sup ? "chemkb-key chemkb-sup" : "chemkb-key"} aria-label={k.aria} onPointerDown={keep} onClick={() => apply(k.run)}>
              {k.sup ? (
                <>
                  <span className="chemkb-base" aria-hidden="true">◌</span>
                  <span className="chemkb-charge">{k.label}</span>
                </>
              ) : (
                k.label
              )}
            </button>
          ))}
        </div>
        <button type="button" tabIndex={-1} className="chemkb-key chemkb-del" aria-label="Delete previous element" onPointerDown={keep} onClick={() => apply(deleteToken)}>
          <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
            <path d="M7 1 H20 a1 1 0 0 1 1 1 V14 a1 1 0 0 1 -1 1 H7 L1 8 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M11 5 L16 11 M16 5 L11 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d={dir === "left" ? "M11 4 L6 9 L11 14" : "M7 4 L12 9 L7 14"}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
