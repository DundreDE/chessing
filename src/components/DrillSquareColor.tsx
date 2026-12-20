"use client";
import { randomSquare, squareColor, SquareColor } from "@/lib/drills";
import { useState } from "react";

const ROUND = 10;

export default function DrillSquareColor({ onExit }: { onExit: () => void }) {
  const [square, setSquare] = useState(() => randomSquare());
  const [asked, setAsked] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean } | null>(null);

  function answer(choice: SquareColor) {
    if (feedback) return;
    const ok = choice === squareColor(square);
    setFeedback({ ok });
    setAsked((a) => a + 1);
    if (ok) setCorrect((c) => c + 1);
    setTimeout(() => {
      setFeedback(null);
      setSquare(randomSquare());
    }, 700);
  }

  function again() {
    setAsked(0);
    setCorrect(0);
    setSquare(randomSquare());
  }

  if (asked >= ROUND && !feedback) {
    return (
      <main className="mx-auto max-w-md space-y-4 p-6">
        <h1 className="text-xl font-bold">Square colors</h1>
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
        <h1 className="text-xl font-bold">Square colors</h1>
        <button className="text-sm underline" onClick={onExit}>
          Back
        </button>
      </div>
      <p className="text-sm text-stone-400">
        Question {Math.min(asked + 1, ROUND)} of {ROUND}
      </p>

      <p
        className={`text-center font-mono text-6xl ${
          feedback ? (feedback.ok ? "text-emerald-400" : "text-red-400") : ""
        }`}
      >
        {square}
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => answer("light")}
          className="rounded bg-stone-300 py-4 text-lg font-semibold text-black hover:bg-stone-200"
        >
          Light
        </button>
        <button
          onClick={() => answer("dark")}
          className="rounded bg-stone-700 py-4 text-lg font-semibold hover:bg-stone-600"
        >
          Dark
        </button>
      </div>
    </main>
  );
}
