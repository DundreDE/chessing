"use client";
import { analyze, type Analysis, type MoveClass } from "@/lib/analysis";
import type { Side } from "@/lib/game";
import { useState, useRef, useEffect } from "react";
import { Engine } from "@/lib/engine";

const ORDER: MoveClass[] = ["best", "good", "inaccuracy", "mistake", "blunder"];
const LABEL: Record<MoveClass, string> = {
  best: "Best",
  good: "Good",
  inaccuracy: "Inaccuracies",
  mistake: "Mistakes",
  blunder: "Blunders",
};

export default function AnalysisPanel({
  moves,
  side,
  startFen,
  onDone,
}: {
  moves: string[];
  side: Side;
  startFen?: string | null;
  onDone?: (a: Analysis) => void;
}) {
  const [state, setState] = useState<"idle" | "running" | "done" | "error">(
    "idle",
  );
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [result, setResult] = useState<Analysis | null>(null);
  const engineRef = useRef<Engine | null>(null);

  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [])

  async function start() {
    setState("running");
    setProgress({ done: 0, total: moves.length + 1 });
    try {
      const engine = await Engine.create();
      engineRef.current = engine;
      const a = await analyze(
        engine,
        moves,
        side,
        startFen ?? undefined,
        (done, total) => setProgress({ done, total }),

      );
      setResult(a);
      setState("done");
      onDone?.(a);

    } catch {
      setState("error");

    } finally {
      engineRef.current?.dispose();
      engineRef.current = null;
    }
  }

  const btn = "rounded bg-stone-700 px-3 py-2 text-sm hover:bg-stone-600";

  if (state === "idle")
    return (
  <button onClick={start} className={btn}>
    Analyze game
  </button>
  );

  if (state === "running") {
    const pct = progress.total
      ? Math.round((progress.done / progress.total) * 100)
      : 0;

    return (
      <div className="space-y-2">
        <p className="text-sm text-stone-400">
          Analyzing... {progress.done} / {progress.total}
        </p>
        <div className="h-2 w-full rounded bg-stone-800">
          <div className="h-2 rounded bg-emerald-500"
              style={{ width: `${pct}%` }}
          />
          </div>
      </div>
    );
  }

  if (state === "error")
    return (
      <div className="space-y-2">
        <p className="text-sm text-red-400">Analysis failed.</p>
        <button onClick={start} className={btn}>
          Try again
        </button>
      </div>
    );

    if (!result) return  null;

    return (
      <div className="space-y-2 rounded bg-stone-800 p-3">
        <p className="text-sm text-stone-300">
          Your Accuracy:{" "}
        <span className="text-lg font-semibold text-stone-100">
          {result.accuracy === null ? "-" : `${result.accuracy.toFixed(0)} %`}
        </span>
        </p>
        <ul className="text-sm text-stone-400">
          {ORDER.map((c) => (
            <li key={c}>
              {LABEL[c]}: {result.counts[c]}
            </li>
          ))}
        </ul>
      </div>
    )
}
