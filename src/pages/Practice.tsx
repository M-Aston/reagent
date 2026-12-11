import { useEffect, useRef, useState } from "react";
import { ALL, BY_ID, TOPICS, type EquationEntry } from "../data";
import { BOX_DAYS, isDue, relativeDays, reviewQueue, shuffle, type Grade, type Progress } from "../lib/progress";
import { useProgress } from "../lib/store";
import { go } from "../lib/router";
import { Chem } from "../lib/format";
import { ChevronLeft } from "../components/ui";
import ChemKeyboard, { useCoarsePointer } from "../components/ChemKeyboard";

type Mode = "due" | "wrong" | "new" | "all" | "smart";

export default function Practice({ params }: { params: URLSearchParams }) {
  if (params.get("start") === "1") return <Session key={params.toString()} params={params} />;
  return <Setup />;
}

/* ---------- building a session ---------- */

function buildQueue(params: URLSearchParams, p: Progress): EquationEntry[] {
  const ids = params.get("ids");
  if (ids) return ids.split(",").map((id) => BY_ID[id]).filter(Boolean);

  const topicParam = params.get("topics");
  const topics = new Set(topicParam ? topicParam.split(",").map(Number) : p.settings.activeTopics);
  const mode = (params.get("mode") ?? "smart") as Mode;
  const pool = ALL.filter((e) => topics.has(e.topic.n));
  const now = Date.now();

  let list: EquationEntry[];
  switch (mode) {
    case "due":
      list = topicParam ? pool.filter((e) => isDue(p.items[e.id], p.settings.staleDays, now)) : reviewQueue(p, now);
      break;
    case "wrong":
      list = pool.filter((e) => p.items[e.id] && p.items[e.id].last < 2);
      break;
    case "new":
      list = pool.filter((e) => !p.items[e.id]);
      break;
    case "all":
      list = pool;
      break;
    default: {
      // Smart: wrong first, then due, then new, then everything else (each group shuffled).
      const wrong = pool.filter((e) => p.items[e.id] && p.items[e.id].last < 2);
      const due = pool.filter((e) => p.items[e.id]?.last === 2 && isDue(p.items[e.id], p.settings.staleDays, now));
      const fresh = pool.filter((e) => !p.items[e.id]);
      const rest = pool.filter((e) => p.items[e.id]?.last === 2 && !isDue(p.items[e.id], p.settings.staleDays, now));
      list = [...shuffle(wrong), ...shuffle(due), ...shuffle(fresh), ...shuffle(rest)];
    }
  }

  const order = params.get("order") ?? (mode === "due" || mode === "smart" ? "priority" : "shuffle");
  if (order === "shuffle") list = shuffle(list);
  const count = params.get("count");
  if (count && count !== "all") list = list.slice(0, Number(count));
  return list;
}

/* ---------- setup screen ---------- */

function Setup() {
  const { progress } = useProgress();
  const [topics, setTopics] = useState<Set<number>>(() => new Set(progress.settings.activeTopics));
  const [mode, setMode] = useState<Mode>("smart");
  const [count, setCount] = useState("20");
  const [order, setOrder] = useState("shuffle");

  const params = new URLSearchParams({ mode, topics: [...topics].sort((a, b) => a - b).join(","), count, order, start: "1" });
  const available = topics.size ? buildQueue(new URLSearchParams({ ...Object.fromEntries(params), count: "all", order: "topic" }), progress).length : 0;
  const willAsk = count === "all" ? available : Math.min(available, Number(count));

  const toggle = (n: number) =>
    setTopics((s) => {
      const next = new Set(s);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  const setYear = (y: 1 | 2 | "all" | "none") =>
    setTopics(new Set(y === "none" ? [] : TOPICS.filter((t) => y === "all" || t.year === y).map((t) => t.n)));

  const MODES: { id: Mode; label: string; hint: string }[] = [
    { id: "smart", label: "Smart mix", hint: "Wrong ones first, then due, then new, then the rest" },
    { id: "due", label: "Due for review", hint: "Wrong, scheduled, or not seen for a while" },
    { id: "wrong", label: "Only ones I got wrong", hint: "Last answer was “didn’t know” or “nearly”" },
    { id: "new", label: "Never reviewed", hint: "Equations you haven’t tried yet" },
    { id: "all", label: "Everything", hint: "Every equation in the chosen topics" },
  ];

  return (
    <main className="page narrow">
      <h1 className="h1">Practise</h1>
      <p className="muted lead">Choose topics and what to focus on. You’ll write each equation, reveal the answer, then mark yourself.</p>

      <section className="card pad">
        <div className="section-head">
          <h2 className="h3">Topics</h2>
          <div className="pills">
            <button className="pill" onClick={() => setYear("all")}>All</button>
            <button className="pill" onClick={() => setYear(1)}>Year 1</button>
            <button className="pill" onClick={() => setYear(2)}>Year 2</button>
            <button className="pill" onClick={() => setYear("none")}>None</button>
          </div>
        </div>
        <div className="topic-checks">
          {TOPICS.map((t) => (
            <label key={t.n} className={topics.has(t.n) ? "check active" : "check"}>
              <input type="checkbox" checked={topics.has(t.n)} onChange={() => toggle(t.n)} />
              <span className="check-num">{t.n}</span>
              <span>{t.title}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="card pad">
        <h2 className="h3">Focus</h2>
        <div className="mode-grid" role="radiogroup" aria-label="Focus">
          {MODES.map((m) => (
            <label key={m.id} className={mode === m.id ? "mode active" : "mode"}>
              <input type="radio" name="mode" checked={mode === m.id} onChange={() => setMode(m.id)} />
              <span className="mode-label">{m.label}</span>
              <span className="small muted">{m.hint}</span>
            </label>
          ))}
        </div>
        <div className="row-wrap">
          <label className="field">
            <span>Questions</span>
            <select value={count} onChange={(e) => setCount(e.target.value)}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="40">40</option>
              <option value="all">All</option>
            </select>
          </label>
          <label className="field">
            <span>Order</span>
            <select value={order} onChange={(e) => setOrder(e.target.value)}>
              <option value="shuffle">Shuffled</option>
              <option value="topic">Topic order</option>
              <option value="priority">Priority (wrong first)</option>
            </select>
          </label>
        </div>
      </section>

      <div className="start-bar">
        <div className="muted">
          {topics.size === 0 ? "Pick at least one topic." : available === 0 ? "Nothing matches — try another focus." : `${willAsk} question${willAsk === 1 ? "" : "s"}`}
        </div>
        <button className="btn btn-primary" disabled={willAsk === 0} onClick={() => go("/practice?" + params.toString())}>
          Start
        </button>
      </div>
    </main>
  );
}

/* ---------- the session ---------- */

interface Answer {
  id: string;
  grade: Grade;
}

function Session({ params }: { params: URLSearchParams }) {
  const { progress, grade } = useProgress();
  const [queue, setQueue] = useState<EquationEntry[]>(() => buildQueue(params, progress));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [attempt, setAttempt] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [requeued, setRequeued] = useState<Set<string>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);
  const gradeRef = useRef<HTMLElement>(null);
  const touch = useCoarsePointer();
  const [typing, setTyping] = useState(false);

  const done = index >= queue.length;
  const item = queue[index];
  const rec = item ? progress.items[item.id] : undefined;

  const reveal = () => {
    setRevealed(true);
    inputRef.current?.blur();
  };

  const mark = (g: Grade) => {
    if (!item) return;
    grade(item.id, g);
    setAnswers((a) => [...a, { id: item.id, grade: g }]);
    if (g === 0 && !requeued.has(item.id)) {
      // Show it again a few cards later in this session.
      const pos = Math.min(index + 4, queue.length);
      setQueue((q) => [...q.slice(0, pos), item, ...q.slice(pos)]);
      setRequeued((s) => new Set(s).add(item.id));
    }
    setIndex((i) => i + 1);
    setRevealed(false);
    setAttempt("");
  };

  // Keyboard: Enter/Space reveals; 1/2/3 marks.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || e.ctrlKey || e.metaKey || e.altKey) return;
      const typing = document.activeElement === inputRef.current;
      if (!revealed) {
        if (e.key === "Enter" || (!typing && e.key === " ")) {
          e.preventDefault();
          reveal();
        }
      } else if (!typing && ["1", "2", "3"].includes(e.key)) {
        e.preventDefault();
        mark((Number(e.key) - 1) as Grade);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Bring the marking buttons into view once the answer is shown.
  useEffect(() => {
    if (revealed) gradeRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [revealed]);

  // Focus the attempt box for each new card (not on phones, where that would pop the keyboard up).
  useEffect(() => {
    if (!touch && !done && !revealed) inputRef.current?.focus();
  }, [index, done, revealed, touch]);

  if (queue.length === 0) {
    return (
      <main className="page narrow">
        <div className="card pad center">
          <h1 className="h2">Nothing to practise here</h1>
          <p className="muted">There are no equations matching that choice right now.</p>
          <div className="row-wrap center">
            <a className="btn btn-primary" href="#/practice">Choose something else</a>
            <a className="btn btn-outline" href="#/">Dashboard</a>
          </div>
        </div>
      </main>
    );
  }

  const right = answers.filter((a) => a.grade === 2).length;
  const wrongN = answers.filter((a) => a.grade === 0).length;

  if (done) return <Summary answers={answers} />;

  const nextDays = BOX_DAYS[Math.min((rec?.box ?? 0) + 1, 5)];

  return (
    <div className="session">
      <header className="topbar">
        <div className="topbar-inner session-bar">
          <a href="#/" className="back-link">
            <ChevronLeft />
            End session
          </a>
          <div className="session-progress">
            <div className="bar">
              <div style={{ width: `${(index / queue.length) * 100}%` }} />
            </div>
            <div className="small strong">
              {index + 1} / {queue.length}
            </div>
          </div>
          <div className="session-score small strong">
            <span className="t-known">{right} right</span>
            <span className="t-review">{wrongN} wrong</span>
          </div>
        </div>
      </header>

      <main className="page narrow">
        <div className="meta-row">
          <span className="tag">
            {item.topic.n} · {item.topic.title}
          </span>
          <span className="small muted">{item.section}</span>
          {rec && (
            <span className={rec.last === 2 ? "tag-soft tag-known" : "tag-soft tag-review"}>
              {rec.last === 2 ? "Known" : rec.last === 1 ? "Nearly last time" : "Wrong last time"} · {relativeDays(rec.lastAt)}
            </span>
          )}
          {!rec && <span className="tag-soft tag-new">New</span>}
        </div>

        <section className="card q-card">
          <div className="eyebrow">Write the equation</div>
          <h1 className="q-title">
            <Chem text={item.q} />
          </h1>
          <div className="small muted">State symbols are shown where they matter. In exams, include them if asked.</div>

          <label className="attempt">
            <span>Your attempt (optional, for your own comparison)</span>
            <input
              ref={inputRef}
              type="text"
              value={attempt}
              onChange={(e) => setAttempt(e.target.value)}
              placeholder="e.g. Mg + 2HCl -> MgCl2 + H2"
              onFocus={() => setTyping(true)}
              onBlur={() => setTyping(false)}
              enterKeyHint="go"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </label>
          {attempt.trim() && !(touch && typing) && (
            <div className="attempt-preview" aria-label="Your attempt, formatted">
              <Chem text={attempt} />
            </div>
          )}
          <div className="small muted hint">
            {touch
              ? "Type numbers normally (H2O shows as H₂O). Arrows, charges and state symbols are on the bar above your keyboard."
              : "Type numbers normally (H2O shows as H₂O). Use -> for →, <=> for ⇌ and ^ for charges (Fe^3+)."}
          </div>
          {touch && <ChemKeyboard inputRef={inputRef} value={attempt} onChange={setAttempt} open={typing && !revealed} />}

          {!revealed ? (
            <button className="btn btn-primary btn-lg" onClick={reveal}>
              Reveal answer {!touch && <kbd>Enter</kbd>}
            </button>
          ) : (
            <div className="answer">
              <div className="eyebrow eyebrow-blue">Answer</div>
              <div className="answer-eq">
                <Chem text={item.a} />
              </div>
              {item.c && (
                <div className="answer-cond">
                  <span className="strong">Conditions:</span> <Chem text={item.c} />
                </div>
              )}
              {item.n && (
                <div className="answer-note">
                  <Chem text={item.n} />
                </div>
              )}
            </div>
          )}
        </section>

        {revealed && (
          <section className="grade" ref={gradeRef}>
            <div className="strong">How did you do?</div>
            <div className="grade-grid">
              <button className="grade-btn grade-wrong" onClick={() => mark(0)}>
                <span className="grade-title">Didn’t know it</span>
                <span className="grade-sub">See again this session · key 1</span>
              </button>
              <button className="grade-btn grade-nearly" onClick={() => mark(1)}>
                <span className="grade-title">Nearly</span>
                <span className="grade-sub">Again tomorrow · key 2</span>
              </button>
              <button className="grade-btn grade-right" onClick={() => mark(2)}>
                <span className="grade-title">Knew it</span>
                <span className="grade-sub">
                  Next in {nextDays} day{nextDays === 1 ? "" : "s"} · key 3
                </span>
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function Summary({ answers }: { answers: Answer[] }) {
  const firstTry = new Map<string, Grade>();
  answers.forEach((a) => {
    if (!firstTry.has(a.id)) firstTry.set(a.id, a.grade);
  });
  const total = firstTry.size;
  const right = [...firstTry.values()].filter((g) => g === 2).length;
  const missed = [...firstTry.entries()].filter(([, g]) => g < 2).map(([id]) => BY_ID[id]);

  return (
    <main className="page narrow">
      <section className="card pad">
        <div className="eyebrow">Session complete</div>
        <h1 className="h1">
          {right} / {total} right first time
        </h1>
        <p className="muted">
          {missed.length === 0
            ? "Every one right first time."
            : `${missed.length} to work on. They’ll come up again in your review.`}
        </p>
        <div className="row-wrap">
          {missed.length > 0 && (
            <button className="btn btn-primary" onClick={() => go(`/practice?ids=${missed.map((e) => e.id).join(",")}&start=1&r=${Date.now()}`)}>
              Practise these {missed.length} again
            </button>
          )}
          <a className="btn btn-outline" href="#/">
            Back to dashboard
          </a>
        </div>
      </section>

      {missed.length > 0 && (
        <section className="card list-card">
          <div className="list-head">
            <h2 className="h3">To work on</h2>
          </div>
          {missed.map((e) => (
            <div key={e.id} className="eq-row">
              <div className="eq-q">
                <Chem text={e.q} />
                <div className="small muted">
                  Topic {e.topic.n} · {e.section}
                </div>
              </div>
              <div className="eq-a">
                <Chem text={e.a} />
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
