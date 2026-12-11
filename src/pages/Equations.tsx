import { useState } from "react";
import { ALL, TOPICS } from "../data";
import { countItems, isStale, relativeDays, statusOf } from "../lib/progress";
import { useProgress } from "../lib/store";
import { Chem } from "../lib/format";
import { StatusChip } from "../components/ui";

type Filter = "all" | "known" | "review" | "new" | "stale";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "known", label: "Known" },
  { id: "review", label: "Needs review" },
  { id: "new", label: "Never reviewed" },
  { id: "stale", label: "Stale" },
];

export default function Equations({ params }: { params: URLSearchParams }) {
  const { progress } = useProgress();
  const initialTopic = Number(params.get("topic")) || 0;
  const [filter, setFilter] = useState<Filter>(() => (FILTERS.some((f) => f.id === params.get("status")) ? (params.get("status") as Filter) : "all"));
  const [topic, setTopic] = useState<number>(initialTopic);
  const [query, setQuery] = useState("");
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState<Set<string>>(new Set());
  const now = Date.now();
  const staleDays = progress.settings.staleDays;

  const q = query.trim().toLowerCase();
  const matches = ALL.filter((e) => {
    if (topic && e.topic.n !== topic) return false;
    const rec = progress.items[e.id];
    if (filter === "stale" ? !isStale(rec, staleDays, now) : filter !== "all" && statusOf(rec) !== filter) return false;
    if (q && !(e.q + " " + e.a + " " + e.section + " " + (e.n ?? "")).toLowerCase().includes(q)) return false;
    return true;
  });
  const counts = countItems(progress, topic ? ALL.filter((e) => e.topic.n === topic) : ALL, now);
  const countFor = (f: Filter) =>
    f === "all" ? counts.total : f === "known" ? counts.known : f === "review" ? counts.review : f === "new" ? counts.fresh : counts.stale;

  const toggleShown = (id: string) =>
    setShown((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1 className="h1">All equations</h1>
          <p className="muted lead">
            {ALL.length} equations across 19 topics. Turn on “Hide answers” to test yourself as you scroll.
          </p>
        </div>
      </div>

      <div className="card toolbar">
        <label className="field grow">
          <span className="sr-only">Search</span>
          <input type="search" placeholder="Search, e.g. chromium, Grignard, NaOH" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="field">
          <span className="sr-only">Topic</span>
          <select value={topic} onChange={(e) => setTopic(Number(e.target.value))}>
            <option value={0}>All topics</option>
            {TOPICS.map((t) => (
              <option key={t.n} value={t.n}>
                {t.n} · {t.title}
              </option>
            ))}
          </select>
        </label>
        <label className="switch">
          <input type="checkbox" checked={hide} onChange={(e) => { setHide(e.target.checked); setShown(new Set()); }} />
          <span>Hide answers</span>
        </label>
        <div className="pills full" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button key={f.id} className={filter === f.id ? "pill active" : "pill"} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="pill-count">{countFor(f.id)}</span>
            </button>
          ))}
        </div>
      </div>

      {matches.length === 0 && <div className="card pad center muted">No equations match.</div>}

      {TOPICS.map((t) => {
        const inTopic = matches.filter((e) => e.topic.n === t.n);
        if (!inTopic.length) return null;
        const sections = [...new Set(inTopic.map((e) => e.section))];
        return (
          <section key={t.n} className="card list-card" id={`topic-${t.n}`}>
            <div className="list-head">
              <div className="topic-num">{t.n}</div>
              <h2 className="h3">{t.title}</h2>
              <a className="btn btn-outline btn-sm push" href={`#/practice?mode=smart&topics=${t.n}&count=all&start=1`}>
                Practise
              </a>
            </div>
            {sections.map((s) => (
              <div key={s}>
                <div className="sub-head">{s}</div>
                {inTopic
                  .filter((e) => e.section === s)
                  .map((e) => {
                    const rec = progress.items[e.id];
                    const hidden = hide && !shown.has(e.id);
                    return (
                      <div key={e.id} className="eq-row">
                        <div className="eq-q">
                          <Chem text={e.q} />
                          <div className="eq-meta">
                            <StatusChip status={statusOf(rec)} stale={isStale(rec, staleDays, now)} />
                            {rec && (
                              <span className="small muted">
                                Last {relativeDays(rec.lastAt, now)} · {rec.right}/{rec.seen} right
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="eq-a-wrap">
                          {hidden ? (
                            <button className="reveal-btn" onClick={() => toggleShown(e.id)}>
                              Show answer
                            </button>
                          ) : (
                            <>
                              <div className="eq-a">
                                <Chem text={e.a} />
                              </div>
                              {e.c && (
                                <div className="small muted">
                                  <Chem text={e.c} />
                                </div>
                              )}
                              {e.n && (
                                <div className="small eq-note">
                                  <Chem text={e.n} />
                                </div>
                              )}
                              {hide && (
                                <button className="link-btn small" onClick={() => toggleShown(e.id)}>
                                  Hide
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            ))}
          </section>
        );
      })}
    </main>
  );
}
