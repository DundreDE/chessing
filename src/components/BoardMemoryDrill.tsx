"use client";
import {
  answerLabel,
  buildRound,
  COLOR_EN,
  moveLabel,
  questionText,
  speak,
  spokenMove,
  TYPE_EN,
  type Round,
} from "@/lib/visualize";
import type { Color, PieceSymbol } from "chess.js";
import { useEffect, useState } from "react";

type Phase = "idle" | "watch" | "ask" | "done";
type Result = { text: string; expected: string; given: string; ok: boolean };

const TYPES: PieceSymbol[] = ["p", "n", "b", "r", "q", "k"];
const COLORS: Color[] = ["w", "b"];

export default function BoardMemoryDrill({ onExit }: { onExit: () => void }) {
  const [plies, setPlies] = useState(4);
  const [msPerPlay, setMsPerPlay] = useState(2500);
  const [voice, setVoice] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function start() {
    if (voice) speak("Ready");
    setRound(buildRound(plies, 3));
    setShown(0);
    setQIndex(0);
    setResults([]);
    setPhase("watch");
  }

  useEffect(() => {
    if (phase !== "watch" || !round) return;
    const t = setTimeout(() => {
      if (shown >= round.moves.length) setPhase("ask");
      else setShown((s) => s + 1);
    }, msPerPlay);
    return () => clearTimeout(t);
  }, [phase, shown, round, msPerPlay]);

  useEffect(() => {
    if (phase === "watch" && voice && round && shown > 0) {
      speak(spokenMove(round.moves[shown - 1]));
    }
  }, [phase, shown, voice, round]);

  function answer(given: string) {
    if (!round) return;
    const q = round.questions[qIndex];
    const ok = given.trim().toLowerCase() === q.answer;
    setResults((r) => [
      ...r,
      { text: questionText(q), expected: q.answer, given, ok },
    ]);
    setText("");
    if (qIndex + 1 >= round.questions.length) setPhase("done");
    else setQIndex((i) => i + 1);
  }

  const q = round?.questions[qIndex];
  const allCorrect = results.length > 0 && results.every((r) => r.ok);

  return (
    <div className="mx-auto max-w-md space-y-6 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Board memory</h1>
        <button className="text-sm underline" onClick={onExit}>
          Back
        </button>
      </div>

      {phase === "idle" && (
        <div className="space-y-4">
          <label className="block text-sm">
            Plies: {plies}
            <input
              type="range"
              min={2}
              max={30}
              step={2}
              value={plies}
              onChange={(e) => setPlies(+e.target.value)}
              className="w-full"
            />
          </label>
          <label className="block text-sm">
            Pace: {(msPerPlay / 1000).toFixed(1)} s per moves
            <input
              type="range"
              min={800}
              max={5000}
              step={100}
              value={msPerPlay}
              onChange={(e) => setMsPerPlay(+e.target.value)}
              className="w-full"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={voice}
              onChange={(e) => setVoice(e.target.checked)}
            />
            Voice: moves are spoken, not shown
          </label>
          <button
            onClick={start}
            className="w-full rounded bg-emerald-600 py-3 font-semibold text-white"
          >
            Start
          </button>
        </div>
      )}

      {phase === "watch" && round && (
        <div className="flex h-40 items-center justify-center font-mono text-5xl">
          {shown === 0
            ? "Memorize the moves"
            : voice
              ? "Listen..."
              : moveLabel(shown - 1, round.moves[shown - 1])}
        </div>
      )}

      {phase === "ask" && q && (
        <div className="space-y-4">
          <p className="text-sm text-neutral-500">
            Question {qIndex + 1} / {round!.questions.length}
          </p>
          <p className="text-2xl">{questionText(q)}</p>

          {q.kind === "pieceAt" ? (
            <div className="space-y-2">
              {COLORS.map((c) => (
                <div key={c} className="grid grid-cols-6 gap-2">
                  {TYPES.map((t) => (
                    <button
                      key={c + t}
                      onClick={() => answer(c + t)}
                      className="rounded border p-2 text-xs hover:bg-stone-800"
                    >
                      {COLOR_EN[c][0]}. {TYPE_EN[t]}
                    </button>
                  ))}
                </div>
              ))}
              <button
                onClick={() => answer("empty")}
                className="w-full rounded border p-2 hover:bg-stone-800"
              >
                Empty
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                answer(text);
              }}
              className="flex gap-2"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                autoFocus
                maxLength={2}
                placeholder="e.g. e4"
                className="w-full rounded border px-3 py-2 font-mono"
              />
              <button className="rounded bg-emerald-600 px-4 text-white">
                OK
              </button>
            </form>
          )}
        </div>
      )}

      {phase === "done" && (
        <div className="space-y-4">
          <p className="text-xl font-semibold">
            {results.filter((r) => r.ok).length} / {results.length} correct
          </p>
          <ul className="space-y-1 text-sm">
            {results.map((r, i) => (
              <li
                key={i}
                className={r.ok ? "text-emerald-600" : "text-red-600"}
              >
                {r.text} Answer: {answerLabel(r.expected)}
                {!r.ok && ` (you said: ${answerLabel(r.given)})`}
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              if (allCorrect) setPlies((p) => Math.min(p + 2, 30));
              setPhase("idle");
            }}
            className="w-full rounded bg-emerald-600 py-3 font-semibold text-white"
          >
            {allCorrect ? `Next level (${plies + 2} plies)` : "Try again"}
          </button>
        </div>
      )}
    </div>
  );
}
