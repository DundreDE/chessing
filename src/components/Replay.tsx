"use client";
import type { Side } from "@/lib/game";
import { buildFrames } from "@/lib/replay";
import { useEffect, useMemo, useState } from "react";
import ReplayBoard from "./ReplayBoard";

export default function Replay({
  moves,
  side,
}: {
  moves: string[];
  side: Side;
}) {
  const frames = useMemo(() => buildFrames(moves), [moves]);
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
    </div>
  );
}
