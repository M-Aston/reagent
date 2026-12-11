import { useRef, useState } from "react";
import { TOPICS } from "../data";
import { dayKey, fromCode, sanitize, toCode, type Progress } from "../lib/progress";
import { useProgress } from "../lib/store";

export default function Settings() {
  const { progress, updateSettings, importProgress, reset } = useProgress();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const answered = Object.keys(progress.items).length;
  const active = new Set(progress.settings.activeTopics);

  const exportFile = () => {
    const blob = new Blob([JSON.stringify(progress, null, 1)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reagent-progress-${dayKey(Date.now())}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const doImport = (p: Progress) => {
    const n = Object.keys(p.items).length;
    importProgress(p, "merge");
    setMessage({ kind: "ok", text: `Imported ${n} equation record${n === 1 ? "" : "s"}. For each equation, the most recent result was kept.` });
  };

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      doImport(sanitize(JSON.parse(await f.text())));
    } catch {
      setMessage({ kind: "error", text: "That file isn’t a Reagent progress file." });
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  const onPasteCode = () => {
    try {
      doImport(fromCode(code));
      setCode("");
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "That code didn’t work." });
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(toCode(progress));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCode(toCode(progress));
      setMessage({ kind: "ok", text: "Couldn’t copy automatically: the code is in the box below. Select it and copy it." });
    }
  };

  const toggleTopic = (n: number) => {
    const next = new Set(active);
    if (next.has(n)) next.delete(n);
    else next.add(n);
    updateSettings({ activeTopics: [...next].sort((a, b) => a - b) });
  };

  return (
    <main className="page narrow">
      <h1 className="h1">Settings &amp; sync</h1>

      <section className="card pad">
        <h2 className="h3">Where your progress is saved</h2>
        <p className="muted">
          Progress is saved in this browser on this device ({answered} equation{answered === 1 ? "" : "s"} answered so far). Nothing is sent
          to a server, so everyone who uses this site has their own separate progress. Clearing your browser data deletes it.
        </p>
        <p className="muted">
          <span className="strong">To carry on on another device:</span> copy your progress code here, open the site on the other
          device, and paste it into “Import”. Importing merges: for each equation the most recent result is kept, so you can go back
          and forth.
        </p>
        <div className="row-wrap">
          <button className="btn btn-primary" onClick={copyCode}>
            {copied ? "Copied!" : "Copy progress code"}
          </button>
          <button className="btn btn-outline" onClick={exportFile}>
            Download backup file
          </button>
        </div>
      </section>

      <section className="card pad">
        <h2 className="h3">Import</h2>
        <label className="field">
          <span>Paste a progress code</span>
          <textarea rows={3} value={code} onChange={(e) => setCode(e.target.value)} placeholder="RGT1.…" spellCheck={false} />
        </label>
        <div className="row-wrap">
          <button className="btn btn-primary" disabled={!code.trim()} onClick={onPasteCode}>
            Import code
          </button>
          <button className="btn btn-outline" onClick={() => fileRef.current?.click()}>
            Import backup file…
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
        {message && (
          <div className={message.kind === "ok" ? "notice notice-ok" : "notice notice-error"} role="status">
            {message.text}
          </div>
        )}
      </section>

      <section className="card pad">
        <h2 className="h3">Review settings</h2>
        <label className="field inline">
          <span>Count an equation as stale after</span>
          <select value={progress.settings.staleDays} onChange={(e) => updateSettings({ staleDays: Number(e.target.value) })}>
            {[7, 14, 30, 60].map((d) => (
              <option key={d} value={d}>
                {d} days
              </option>
            ))}
          </select>
        </label>
        <p className="small muted">Stale equations are added to your review, even ones you knew.</p>

        <h3 className="h4">Topics in my review</h3>
        <p className="small muted">
          Untick topics you haven’t been taught yet. They’re left out of “Today’s review” and “Learn new”, but you can still practise
          them by choosing them on the Practise page.
        </p>
        <div className="topic-checks">
          {TOPICS.map((t) => (
            <label key={t.n} className={active.has(t.n) ? "check active" : "check"}>
              <input type="checkbox" checked={active.has(t.n)} onChange={() => toggleTopic(t.n)} />
              <span className="check-num">{t.n}</span>
              <span>{t.title}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="card pad danger-zone">
        <h2 className="h3">Reset</h2>
        <p className="muted">Deletes all progress in this browser. Download a backup first if you might want it back.</p>
        <button
          className="btn btn-danger"
          onClick={() => {
            if (confirm("Delete all your progress in this browser? This can’t be undone.")) {
              reset();
              setMessage(null);
            }
          }}
        >
          Reset all progress
        </button>
      </section>
    </main>
  );
}
