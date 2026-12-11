import { useState } from "react";
import { ALL, TOPICS, itemsInTopic } from "../data";
import { countItems, dayKey, DAY, reviewQueue } from "../lib/progress";
import { useProgress } from "../lib/store";
import { go } from "../lib/router";
import { Dot, StackBar } from "../components/ui";

type YearFilter = "all" | 1 | 2;

export default function Dashboard() {
  const { progress } = useProgress();
  const [year, setYear] = useState<YearFilter>("all");
  const now = Date.now();

  const active = new Set(progress.settings.activeTopics);
  const activeItems = ALL.filter((e) => active.has(e.topic.n));
  const overall = countItems(progress, ALL, now);
  const queue = reviewQueue(progress, now);
  const wrong = queue.filter((e) => progress.items[e.id]!.last < 2).length;
  const staleDue = queue.filter((e) => {
    const r = progress.items[e.id]!;
    return r.last === 2 && r.due > now;
  }).length;
  const scheduled = queue.length - wrong - staleDue;
  const newActive = activeItems.filter((e) => !progress.items[e.id]).length;
  const firstNewTopic = TOPICS.find((t) => active.has(t.n) && itemsInTopic(t.n).some((e) => !progress.items[e.id]));

  const parts: string[] = [];
  if (wrong) parts.push(`${wrong} you got wrong or nearly right last time`);
  if (scheduled) parts.push(`${scheduled} scheduled for another look`);
  if (staleDue) parts.push(`${staleDue} you haven’t seen in over ${progress.settings.staleDays} days`);

  const days = Array.from({ length: 14 }, (_, i) => {
    const t = now - (13 - i) * DAY;
    const d = progress.daily[dayKey(t)];
    return { t, r: d?.r ?? 0, c: d?.c ?? 0 };
  });
  const maxDay = Math.max(5, ...days.map((d) => d.r));
  const weekTotal = days.slice(7).reduce((s, d) => s + d.r, 0);

  const topics = TOPICS.filter((t) => year === "all" || t.year === year);

  return (
    <main className="page">
      <section className="hero-row">
        <div className="hero">
          <div className="eyebrow eyebrow-light">Today’s review</div>
          {queue.length > 0 ? (
            <>
              <h1 className="hero-title">
                {queue.length} equation{queue.length === 1 ? " is" : "s are"} due
              </h1>
              <p className="hero-text">{sentence(parts)}.</p>
            </>
          ) : Object.keys(progress.items).length === 0 ? (
            <>
              <h1 className="hero-title">Learn every equation, topic by topic</h1>
              <p className="hero-text">
                {ALL.length} equations from all 19 topics. You’ll be shown a reaction, write the equation, then check
                it and say how you did. Anything you miss comes back sooner.
              </p>
            </>
          ) : (
            <>
              <h1 className="hero-title">You’re all caught up</h1>
              <p className="hero-text">
                Nothing is due. {newActive > 0 ? `There are ${newActive} equations you haven’t tried yet.` : "You’ve tried every equation in your topics."}
              </p>
            </>
          )}
          <div className="hero-actions">
            {queue.length > 0 && (
              <button className="btn btn-light" onClick={() => go("/practice?mode=due&count=all&start=1")}>
                Start review · {queue.length}
              </button>
            )}
            {wrong > 0 && (
              <button className="btn btn-ghost-dark" onClick={() => go("/practice?mode=wrong&count=all&start=1")}>
                Only ones I got wrong · {wrong}
              </button>
            )}
            {newActive > 0 && (
              <button
                className={queue.length > 0 ? "btn btn-ghost-dark" : "btn btn-light"}
                onClick={() => go("/practice?mode=new&count=10&order=topic&start=1")}
              >
                Learn 10 new{firstNewTopic ? ` · from Topic ${firstNewTopic.n}` : ""}
              </button>
            )}
            <button className="btn btn-ghost-dark" onClick={() => go("/practice")}>
              Pick topics…
            </button>
          </div>
        </div>

        <div className="card overall">
          <div className="muted-strong">Overall · {overall.total} equations</div>
          <StackBar counts={overall} height={14} />
          <div className="stat-grid">
            <Stat n={overall.known} label="Known" kind="known" href="#/equations?status=known" />
            <Stat n={overall.review} label="Needs review" kind="review" href="#/equations?status=review" />
            <Stat n={overall.fresh} label="Never reviewed" kind="new" href="#/equations?status=new" />
            <Stat
              n={overall.stale}
              label={`Not seen in ${progress.settings.staleDays}+ days`}
              kind="stale"
              href="#/equations?status=stale"
            />
          </div>
          <div className="activity">
            <div className="activity-head">
              <span>Last 14 days</span>
              <span>{weekTotal} answered this week</span>
            </div>
            <div className="activity-bars" role="img" aria-label={`Answers per day over the last 14 days`}>
              {days.map((d) => (
                <div
                  key={d.t}
                  className="activity-bar"
                  title={`${new Date(d.t).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}: ${d.r} answered, ${d.c} known`}
                >
                  <div style={{ height: `${(d.r / maxDay) * 100}%` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="small muted">
            Saved in this browser. To use another device, go to <a href="#/settings">Settings &amp; sync</a>.
          </div>
        </div>
      </section>

      <section className="card list-card">
        <div className="list-head">
          <h2 className="h2">Topics</h2>
          <div className="small muted">Numbered as in the ChemRevise Edexcel guides</div>
          <div className="pills" role="group" aria-label="Filter topics by year">
            {(["all", 1, 2] as YearFilter[]).map((y) => (
              <button key={y} className={year === y ? "pill active" : "pill"} aria-pressed={year === y} onClick={() => setYear(y)}>
                {y === "all" ? "All" : y === 1 ? "Year 1 (1–10)" : "Year 2 (11–19)"}
              </button>
            ))}
          </div>
        </div>
        {topics.map((t) => {
          const c = countItems(progress, itemsInTopic(t.n), now);
          const off = !active.has(t.n);
          return (
            <div key={t.n} className={off ? "topic-row inactive" : "topic-row"}>
              <div className="topic-num">{t.n}</div>
              <div className="topic-main">
                <a className="topic-title" href={`#/equations?topic=${t.n}`}>
                  {t.title}
                </a>
                <div className="small muted">
                  {c.total} equation{c.total === 1 ? "" : "s"}
                  {off && " · not in your review topics"}
                </div>
              </div>
              <div className="topic-progress">
                <StackBar counts={c} />
                <div className="small muted">
                  {c.known} known · {c.review} to review · {c.fresh} new
                  {c.stale > 0 && ` · ${c.stale} stale`}
                </div>
              </div>
              <button className="btn btn-outline" onClick={() => go(`/practice?mode=smart&topics=${t.n}&count=all&start=1`)}>
                Practise
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
}

function Stat({ n, label, kind, href }: { n: number; label: string; kind: "known" | "review" | "new" | "stale"; href: string }) {
  return (
    <a className="stat" href={href}>
      <div className="stat-n">{n}</div>
      <div className="stat-label">
        <Dot kind={kind} />
        {label}
      </div>
    </a>
  );
}

function sentence(parts: string[]) {
  if (parts.length <= 1) return parts.join("");
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}
