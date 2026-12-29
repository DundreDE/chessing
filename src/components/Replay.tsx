"use client";
import type { Side } from "@/lib/game";
import { buildFrames } from "@/lib/replay";
import type { MoveStat } from "@/lib/stats";
import { Fragment, useEffect, useMemo, useState } from "react";
import ReplayBoard from "./ReplayBoard";
import type { Analysis, MoveClass } from "@/lib/analysis";

const BADGE: Record<MoveClass, { sym: string; cls: string}> = {
  best: { sym: "!!", cls: "bg-emerald-600" },
  good: { sym: "!", cls: "bg-lime-700" },
  inaccuracy: { sym: "!?", cls: "bg-yellow-600"},
  mistake: { sym: "?", cls: "bg-orange-600" },
  blunder: { sym: "x", cls: "bg-red-600" },
};

export default function Replay({
  moves,
  side,
  stats = [],
  startFen,
  analysis = null,
}: {
  moves: string[];
  side: Side;
  stats?: MoveStat[];
  startFen?: string | null;
  analysis?: Analysis | null;
}) {
  const frames = useMemo(
    () => buildFrames(moves, startFen ?? undefined),
    [moves, startFen],
  );
  const [index, setIndex] = useState(0);
  const last = frames.length - 1;
  const [playing, setPlaying] = useState(false);
  const running = playing && index < last;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => i + 1), 900);
    return () => clearTimeout(t);
  }, [running, index]);

  function go(i: number) {
    setPlaying(false);
    setIndex(Math.min(last, Math.max(0, i)));
  }

  function togglePlay() {
    if (running) {
      setPlaying(false);
      return;
    }
    if (index >= last) setIndex(0);
    setPlaying(true);
  }

  const label =
    index === 0
      ? "Start position"
      : `${Math.ceil(index / 2)}${index % 2 === 1 ? "." : "..."} ${moves[index - 1]}`;

  function plyLabel(ply: number) {
    return `${Math.ceil(ply / 2)}${ply % 2 === 1 ? "." : "..."} ${moves[ply - 1]}`;
  }

  const flagged = stats
    .map((s, k) => ({ ply: side === "w" ? 2 * k + 1 : 2 * k + 2, s }))
    .filter(({ ply, s }) => ply <= last && (s.peeks > 0 || s.illegal > 0));

  const btn = "rounded bg-stone-700 px-3 py-2 text-sm hover:bg-stone-600";

  return (
    <div className="space-y-3">
      <ReplayBoard frames={frames} index={index} side={side} />
      <input
        type="range"
        min={0}
        max={last}
        value={index}
        onChange={(e) => go(Number(e.target.value))}
        className="w-full accent-stone-400"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => go(0)} className={btn}>
          Beginning
        </button>
        <button onClick={() => go(index - 1)} className={btn}>
          Back
        </button>
        <button onClick={togglePlay} className={btn}>
          {running ? "Pause" : "Play"}
        </button>
        <button onClick={() => go(index + 1)} className={btn}>
          Next
        </button>
        <button onClick={() => go(last)} className={btn}>
          End
        </button>
      </div>
      <p className="text-sm text-stone-400">
        Move {index} / {last}: {label}
      </p>
      {analysis && (
        <div className="grid grid-cols-[2rem_1fr_1fr] gap-1 text-sm">
          {Array.from({ length: Math.ceil(moves.length / 2) }, (_, k) =>
            <Fragment key={k}>
              <span className="py-1 text-stone-500">{k + 1}.</span>
              {[2 * k + 1, 2 * k + 2].map((ply) => {
                const m = analysis.moves[ply - 1];
                if (!m) return <span key={ply}/>;
                const b = BADGE[m.cls];
                return (
                  <button
                    key={ply}
                    onClick={() => go(ply)}
                    className={`flex items-center gap-2 rounded px-2 py-1 text-left hover:bg-stone-700 ${
                      ply === index ? "bg-stone-700 ring-1 ring-stone-400" : ""
                    }`}
                  >
                    <span>{m.san}</span>
                    <span 
                      className={`rounded px-1 text-xs font-semibold text-white ${b.cls}`}
                    >{b.sym}
                    </span>
                  </button>
                );
              })}
            </Fragment>
          )}
        </div>
      )}
      {flagged.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-stone-400">
            Moves where you peeked or mistyped:
          </p>
          <div className="flex flex-wrap gap-2">
            {flagged.map(({ ply, s }) => (
              <button
                key={ply}
                onClick={() => go(ply)}
                className={`${btn} ${ply === index ? "ring-2 ring-emerald-400" : ""}`}
              >
                {plyLabel(ply)}
                {s.peeks > 0 ? ` | peek ${s.peeks}` : ""}
                {s.illegal > 0 ? ` | ${s.illegal} illegal` : ""}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
