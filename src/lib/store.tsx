import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyGrade,
  emptyProgress,
  loadProgress,
  mergeProgress,
  saveProgress,
  STORAGE_KEY,
  type Grade,
  type Progress,
  type Settings,
} from "./progress";

interface Store {
  progress: Progress;
  grade: (id: string, g: Grade) => void;
  updateSettings: (s: Partial<Settings>) => void;
  importProgress: (p: Progress, mode: "merge" | "replace") => void;
  reset: () => void;
}

const Ctx = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress);

  // Save on every change.
  useEffect(() => saveProgress(progress), [progress]);

  // Keep several open tabs in step.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setProgress(loadProgress());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const grade = useCallback((id: string, g: Grade) => setProgress((p) => applyGrade(p, id, g)), []);
  const updateSettings = useCallback(
    (s: Partial<Settings>) =>
      setProgress((p) => ({ ...p, settings: { ...p.settings, ...s }, updatedAt: Date.now() })),
    [],
  );
  const importProgress = useCallback(
    (incoming: Progress, mode: "merge" | "replace") =>
      setProgress((p) => (mode === "merge" ? mergeProgress(p, incoming) : { ...incoming, updatedAt: Date.now() })),
    [],
  );
  const reset = useCallback(() => setProgress(emptyProgress()), []);

  const value = useMemo(
    () => ({ progress, grade, updateSettings, importProgress, reset }),
    [progress, grade, updateSettings, importProgress, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useProgress outside ProgressProvider");
  return v;
}
