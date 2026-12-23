"use client";
import type { QuizItem } from "@/lib/geometry";
import { useEffect, useState } from "react";

type Props = {
  title: string;
  makeItem: () => QuizItem;
  onExit: () => void;
};

export default function QuizDrill({ title, makeItem, onExit }: Props) {
  const [item, setItem] = useState<QuizItem | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({
    correct: 0,
    total: 0,
    streak: 0,
    best: 0,
  });

  useEffect(() => {
    setItem(makeItem());
  }, [makeItem]);

  useEffect(() => {
    if (!picked || !item) return;
    const t = setTimeout(
      () => {
        setItem(makeItem());
        setPicked(null);
      },
      picked === item.answer ? 600 : 1500,
    );
    return () => clearTimeout(t);
  }, [picked, item, makeItem]);

  function choose(opt: string) {
    if (!item || picked) return;
    const ok = opt === item.answer;
    setPicked(opt);
    setScore((s) => {
      const streak = ok ? s.streak + 1 : 0;
      return {
        correct: s.correct + (ok ? 1 : 0),
        total: s.total + 1,
        streak,
        best: Math.max(s.best, streak),
      };
    });
  }
  function optionClass(opt: string) {
    const base = "rounded border p-3 text-lg";
    if (!picked || !item) return `${base} hover:bg-stone-800`;
    if (opt === item.answer)
      return `${base} border-emerald-500 bg-emerald-900/40`;
    if (opt === picked) return `${base} border-red-500 bg-red-900/40`;
    return `${base} opacity-50`;
  }

  return (
    <main className="mx-auto max-w-md space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">{title}</h1>
        <button className="text-sm underline" onClick={onExit}>
          Back
        </button>
      </div>

      <p className="text-sm text-stone-400">
        {score.correct} / {score.total} | Streak {score.streak} | Best{" "}
        {score.best}
      </p>

      {item && (
        <div className="space-y-4">
          <p className="text-2xl">{item.prompt}</p>
          <div
            className={`grid gap-2 ${item.options.length === 6 ? "grid-cols-3" : "grid-cols-2"}`}
          >
            {item.options.map((opt) => (
              <button
                key={opt}
                onClick={() => choose(opt)}
                className={optionClass(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
