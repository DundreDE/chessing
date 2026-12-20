"use client";
import { randomSquare, squareAt, squareColor } from "@/lib/drills";
import { useState } from "react";

const ROUND = 10;
const INDEXES = [0, 1, 2, 3, 4, 5, 6, 7];

export default function DrillCoordinate({ onExit }: { onExit: () => void }) {
  const [target, setTarget] = useState(() => randomSquare());
  const [asked, setAsked] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  function answer(square: string) {
    if (picked) return;
    setPicked(square);
    setAsked((a) => a + 1);
    if (square === target) setCorrect((c) => c + 1);
    setTimeout(() => {
      setPicked(null);
      setTarget(randomSquare());
    }, 700);
  }

  function again() {
    setAsked(0);
    setCorrect(0);
    setTarget(randomSquare());
  }

  function cellColor(square: string) {
    if (picked && square === target) return "bg-emerald-500";
    if (picked && square === picked) return "bg-red-500";
    return squareColor(square) === "light" ? "bg-stone-300" : "bg-stone-600";
  }

  if (asked >= ROUND && !picked) {
    return (
      <main className="mx-auto max-w-md space-y-4 p-6">
        <h1 className="text-xl font-bold">Coordinate to square</h1>
        <p className="text-2xl font-semibold">
          {correct} / {ROUND}
        </p>
        <div className="flex gap-2">
          <button
            onClick={again}
            className="rounded bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-500"
          >
            Again
          </button>
          <button
            onClick={onExit}
            className="rounded bg-stone-800 px-3 py-2 hover:bg-stone-700"
          >
            Back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-bold">Coordinate to square</h1>
        <button className="text-sm underline" onClick={onExit}>
          Backk
        </button>
      </div>
      <p className="text-sm text-stone-400">
        Question {Math.min(asked + 1, ROUND)} of {ROUND}
      </p>

      <p className="text-center font-mono text-6xl">{target}</p>

      <div className="grid grid-cols-8 overflow-hidden rounded">
        {INDEXES.map((row) =>
          INDEXES.map((col) => {
            const square = squareAt(row, col);
            return (
              <button
                key={square}
                onClick={() => answer(square)}
                className={`aspect-square ${cellColor(square)}`}
              />
            );
          }),
        )}
      </div>
    </main>
  );
}
