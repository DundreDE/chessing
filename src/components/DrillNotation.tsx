"use client";
import {
  makeNotationItem,
  sanMatches,
  type NotationItem,
} from "@/lib/notationDrill";
import { useEffect, useState } from "react";
import MoveBoard from "./MoveBoard";

type Mode = "write" | "play";

export default function DrillNotation({ onExit }: { onExit: () => void }) {
  const [mode, setMode] = useState<Mode>("write");
  const [item, setItem] = useState<NotationItem | null>(null);
  const [text, setText] = useState("");
  const [picks, setPicks] = useState<string[]>([]);
  const [ok, setOk] = useState<boolean | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    setItem(makeNotationItem());
  }, []);

  function next() {
    setItem(makeNotationItem());
    setText("");
    setPicks([]);
    setOk(null);
  }

  function switchMode(m: Mode) {
    setMode(m);
    setScore({ correct: 0, total: 0 });
    next();
  }

  function record(correct: boolean) {
    setOk(correct);
    setScore((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
    }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!item || ok !== null) return;
    record(sanMatches(text, item.move.san));
  }

  function onSquare(sq: string) {
    if (!item || ok !== null) return;
    if (picks.length === 0) {
      setPicks([sq]);
      return;
    }
    if (picks[0] === sq) {
      setPicks([]);
      return;
    }
    record(picks[0] === item.move.from && sq === item.move.to);
    setPicks([picks[0], sq]);
  }

  const showAnswer = ok !== null;
  const highlight = item
    ? mode === "write" || showAnswer
      ? [item.move.from, item.move.to]
      : []
    : [];

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Notation</h1>
        <button className="text-sm underline" onClick={onExit}>
          Back
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ["write", "Board to Notation"],
            ["play", "Notation to Board"],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={`rounded px-2 py-2 text-sm ${
              mode === m ? "bg-stone-600" : "bg-stone-800 hover:bg-stone-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="text-sm text-stone-400">
        {score.correct} / {score.total} correct
      </p>

      {item && (
        <div className="space-y-4">
          <p className="text-lg">
            {mode === "write" ? (
              <>Write this move ({item.side === "w" ? "White" : "Black"}):</>
            ) : (
              <>
                Play{" "}
                <span className="font-mono font-bold">{item.move.san}</span>(
                {item.side === "w" ? "White" : "Black"}):
              </>
            )}
          </p>
          <MoveBoard
            fen={item.fen}
            side={item.side}
            highlight={highlight}
            selected={mode === "play" ? picks : []}
            onSquare={mode === "play" ? onSquare : undefined}
          />

          {mode === "write" && !showAnswer && (
            <form onSubmit={submit} className="flex gap-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                autoFocus
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder="e.g. Nf3, exd5, O-O"
                className="w-full rounded bg-stone-800 px-3 py-2 font-mono"
              />
              <button className="rounded bg-stone-700 px-4 hover:bg-stone-600">
                OK
              </button>
            </form>
          )}

          {showAnswer && (
            <div className="space-y-3">
              <p className={ok ? "text-emerald-400" : "text-red-400"}>
                {ok
                  ? "Correct."
                  : mode === "write"
                    ? `Wrong. Correct notation: ${item.move.san}`
                    : `Wrong. It was ${item.move.from} to ${item.move.to}.`}
              </p>
              <button
                onClick={next}
                autoFocus
                className="w-full rounded bg-stone-700 py-3 font-semibold hover:bg-stone-600"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
