"use client";
import {
  makeNotationItem,
  sanMatches,
  type NotationItem,
} from "@/lib/notationDrill";
import { useEffect, useState } from "react";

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
          <button key={m}></button>
        ))}
      </div>
    </main>
  );
}
