"use client";

import { useEffect, useEffectEvent, useRef, useState, type MouseEvent } from "react";
import { CubeViewer } from "../elements/CubeViewer";
import PageHeader from "../elements/PageHeader";
import { rubikScramble } from "@/src/utils/rubikScramble";
import { useHydrated } from "@/src/utils/useHydrated";

// ---------------- types ----------------
type SolveRecord = {
  time: number;
  scramble: string;
  date: number;
};

const STORAGE_KEY = "rubik_records_v1";

const loadRecords = (): SolveRecord[] => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved)
      ? saved.filter((r) => typeof r?.time === "number" && typeof r?.scramble === "string")
      : [];
  } catch {
    return [];
  }
};

const saveRecords = (records: SolveRecord[]) => {
  try {
    if (records.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    else localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
};

const seconds = (ms: number) => (ms / 1000).toFixed(2);

// Drop focus after a mouse or touch click, so the next Space reaches the timer.
// Keyboard clicks (detail 0) keep their focus.
const releaseFocus = (e: MouseEvent<HTMLElement>) => {
  if (e.detail > 0 && document.activeElement instanceof HTMLElement) document.activeElement.blur();
};

const ScrambleTrainer = () => {
  const [scramble, setScramble] = useState(() => rubikScramble(20));
  const [view, setView] = useState<"3D" | "2D">("3D");

  // timer
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);
  const startRef = useRef(0);
  const rafRef = useRef(0);

  // records
  const [records, setRecords] = useState(loadRecords);
  const [saveFailed, setSaveFailed] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const updateRecords = (next: SolveRecord[]) => {
    setRecords(next);
    setSaveFailed(!saveRecords(next));
  };

  const start = () => {
    startRef.current = performance.now();
    const loop = () => {
      setTime(performance.now() - startRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };
    setTime(0);
    setRunning(true);
    rafRef.current = requestAnimationFrame(loop);
  };

  const stop = () => {
    cancelAnimationFrame(rafRef.current);
    const elapsed = performance.now() - startRef.current;
    setRunning(false);
    setTime(elapsed);
    updateRecords([{ time: elapsed, scramble, date: Date.now() }, ...records]);
  };

  const toggle = () => (running ? stop() : start());

  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setTime(0);
  };

  /* ---------- keyboard ---------- */
  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === "KeyR" && !e.repeat) reset();
    if (e.code !== "Space") return;
    // A focused control handles Space itself.
    if (e.target instanceof Element && e.target.closest("a, button, input")) return;
    e.preventDefault();
    if (!e.repeat) toggle();
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKeyDown(e);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* ---------- stats ---------- */
  const times = records.map((r) => r.time);
  const stats = [
    { label: "Best", value: Math.min(...times) },
    { label: "Average", value: times.reduce((a, b) => a + b, 0) / times.length },
    { label: "Worst", value: Math.max(...times) },
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8" onClick={releaseFocus}>
      {/* LEFT PANEL */}
      <div className="space-y-6">
        {/* Scramble */}
        <div className="panel p-5">
          <p className="text-center font-mono text-lg leading-relaxed text-accent sm:text-xl">{scramble}</p>
          <div className="mt-4 flex justify-center">
            <button type="button" onClick={() => setScramble(rubikScramble(20))} disabled={running} className="btn">
              New Scramble
            </button>
          </div>
        </div>

        {/* Timer */}
        <div className="panel p-6 text-center">
          <div role="timer" className="font-mono text-6xl font-semibold tabular-nums sm:text-7xl">
            {seconds(time)}
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button type="button" onClick={toggle} className="btn btn-primary min-w-28">
              {running ? "Stop" : "Start"}
            </button>
            <button type="button" onClick={reset} className="btn min-w-28">Reset</button>
          </div>

          <p className="mt-4 hidden text-sm text-muted sm:block">Space = Start/Stop | R = Reset</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="panel space-y-4 p-5">
        <div role="group" aria-label="Cube view" className="flex justify-center gap-2">
          {(["3D", "2D"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setView(option)}
              aria-pressed={view === option}
              className="btn aria-pressed:border-accent aria-pressed:text-accent"
            >
              {option}
            </button>
          ))}
        </div>
        <CubeViewer scramble={`x2 ${scramble}`} visualization={view} />
      </div>

      {/* History */}
      <section aria-labelledby="times-heading" className="panel p-5 lg:col-span-2">
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-3">
          <h2 id="times-heading" className="text-lg font-semibold">
            Your times <span className="text-sm font-normal text-muted">({records.length})</span>
          </h2>

          {records.length > 0 &&
            (confirmingClear ? (
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span>Delete all saved times?</span>
                <button
                  type="button"
                  onClick={() => {
                    updateRecords([]);
                    setConfirmingClear(false);
                  }}
                  className="btn text-danger hover:border-danger hover:text-danger"
                >
                  Delete
                </button>
                <button type="button" autoFocus onClick={() => setConfirmingClear(false)} className="btn">
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="btn hover:border-danger hover:text-danger"
              >
                Clear History
              </button>
            ))}
        </div>

        {saveFailed && (
          <p role="alert" className="mt-3 text-sm text-danger">
            Your browser blocked saving, so these times will be lost when you leave the page.
          </p>
        )}

        {records.length === 0 ? (
          <p className="mt-3 text-muted">No times yet. Stop the timer to save your first one in this browser.</p>
        ) : (
          <>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
              {stats.map(({ label, value }) => (
                <div key={label} className="rounded-lg bg-inset px-2 py-3">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-mono text-lg font-semibold tabular-nums">{seconds(value)}</dd>
                </div>
              ))}
            </dl>

            <ol tabIndex={0} aria-label="Saved times, newest first" className="mt-4 max-h-72 divide-y divide-line overflow-y-auto">
              {records.map((r, i) => (
                <li key={i} className="flex justify-between gap-4 py-2.5 pr-2 font-mono text-sm">
                  <span className="font-semibold tabular-nums">{seconds(r.time)}s</span>
                  <span className="min-w-0 text-right text-muted">{r.scramble}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </div>
  );
};

const ScramblePage = () => {
  // The scramble is random and the records live in the browser, so neither can be server-rendered.
  const hydrated = useHydrated();

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Rubik Scramble" subtitle="Training & Timer System" />
      {hydrated ? (
        <ScrambleTrainer />
      ) : (
        <p className="panel flex min-h-[640px] items-center justify-center text-muted">Preparing a scramble…</p>
      )}
    </div>
  );
};

export default ScramblePage;
