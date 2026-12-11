import type { Counts, Status } from "../lib/progress";

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <rect x="1" y="1" width="28" height="28" rx="7" fill="#14171C" />
      <path d="M9 20 L15 9 L21 20" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.5 16 H18.5" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Stacked bar: known (blue) then needs review (orange) over a grey "new" track. */
export function StackBar({ counts, height = 8 }: { counts: Counts; height?: number }) {
  const pct = (n: number) => (counts.total ? (n / counts.total) * 100 : 0);
  return (
    <div
      className="stackbar"
      style={{ height, borderRadius: height / 2 }}
      role="img"
      aria-label={`${counts.known} known, ${counts.review} need review, ${counts.fresh} never reviewed`}
    >
      {counts.known > 0 && <div style={{ width: `${pct(counts.known)}%`, background: "var(--known)" }} />}
      {counts.review > 0 && <div style={{ width: `${pct(counts.review)}%`, background: "var(--review)" }} />}
    </div>
  );
}

const STATUS_LABEL: Record<Status, string> = { known: "Known", review: "Needs review", new: "Never reviewed" };

export function StatusChip({ status, stale }: { status: Status; stale?: boolean }) {
  return (
    <span className="chips-inline">
      <span className={`chip chip-${status}`}>{STATUS_LABEL[status]}</span>
      {stale && <span className="chip chip-stale">Stale</span>}
    </span>
  );
}

export function Dot({ kind }: { kind: "known" | "review" | "new" | "stale" }) {
  return <span className={`dot dot-${kind}`} aria-hidden="true" />;
}

export function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M10 3 L5 8 L10 13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
