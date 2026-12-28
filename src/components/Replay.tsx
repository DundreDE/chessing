"use client";
import type { Side } from "@/lib/game";
import { buildFrames } from "@/lib/replay";
import type { MoveStat } from "@/lib/stats";
import { useEffect, useMemo, useState } from "react";
import ReplayBoard from "./ReplayBoard";

export default function Replay({
  moves,
  side,
  stats = [],
  startFen,
}: {
  moves: string[];
  side: Side;
  stats?: MoveStat[];
  startFen?: string | null;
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
