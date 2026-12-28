"use client";
import type { Side } from "@/lib/game";
import { Chess } from "chess.js";
import { useState, type ReactNode } from "react";
import { GLYPHS } from "./PeekBoard";

export default function MemorizeGate({
  startFen,
  side,
  children,
}: {
  startFen: string | null;
  side: Side;
  children: ReactNode;
}) {
  const [started, setStarted] = useState(false);

  if (!startFen || started) return <>{children}</>;

  const rows = new Chess(startFen).board();
  const view =
    side === "w" ? rows : [...rows].reverse().map((r) => [...r].reverse());

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-stone-400">
        Memorize the position, then Start.
      </p>
      <div className="grid grid-cols-8 border border-stone-700">
        {view.map((row, j) =>
          row.map((sq, i) => (
            <div
              key={`${j}-${i}`}
              className={`flex h-10 w-10 items-center justify-center text-2xl ${
                (i + j) % 2 === 1 ? "bg-stone-700" : "bg-stone-500"
              } ${sq?.color === "w" ? "text-white" : "text-black"}`}
            >
              {sq ? GLYPHS[sq.type] : ""}
            </div>
          )),
        )}
      </div>
      <button
        onClick={() => setStarted(true)}
        className="rounded bg-stone-200 px-2 py-2 text-sm font-medium text-stone-900 hover:bg-white"
      >
        Start
      </button>
    </div>
  );
}
