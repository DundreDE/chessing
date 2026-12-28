"use client";
import type { GameResult } from "@/lib/game";
import { summarize, type MoveStat } from "@/lib/stats";
import { useState } from "react";

type FinishedResult = Extract<GameResult, { over: true }>;

const REASONS: Record<FinishedResult["reason"], string> = {
  checkmate: "Checkmate",
  stalemate: "Stalemate",
  repetition: "Threefold repetition",
  insufficient: "Insufficient material",
  fifty: "Fifty-move rule",
};

const OUTCOMES: Record<FinishedResult["outcome"], string> = {
  win: "You won",
  loss: "You lost",
  draw: "Draw",
};

export default function ResultPanel({
  result,
  peekCount,
  showPeeks,
  pgn,
  stats,
  onNewGame,
}: {
  result: FinishedResult;
  peekCount: number;
  showPeeks: boolean;
  pgn: string;
  stats: MoveStat[];
  onNewGame: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const summary = summarize(stats);

  async function copy() {
    try {
      await navigator.clipboard.writeText(pgn);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <section className="space-y-3 rounded bg-stone-800 p-4">
      <h2 className="text-lg font-semibold"> {OUTCOMES[result.outcome]}</h2>
      <p className="text-sm text-stone-400">{REASONS[result.reason]}</p>
      {showPeeks && <p className="text-sm">Peeks used: {peekCount}</p>}

      {summary && (
        <ul className="space-y-1 text-sm text-stone-300">
          <li>Your moves: {summary.moves}</li>
          <li>Illegal attempts: {summary.illegal}</li>
          <li>Average time per move: {summary.avgSeconds.toFixed(0)} s</li>
          <li>
            Slowest move: your move {summary.slowestMove} (
            {summary.slowestSeconds.toFixed(0)} s)
          </li>
        </ul>
      )}

      <textarea
        readOnly
        value={pgn}
        rows={3}
        className="w-full rounded bg-stone-900 p-2 font-mono text-xs"
      />
      <div className="flex gap-2">
        <button
          onClick={copy}
          className="rounded bg-stone-700 px-3 py-2 text-sm hover:bg-stone-600"
        >
          {copied ? "Copied" : "Copy PGN"}
        </button>
        <button
          onClick={onNewGame}
          className="rounded bg-emerald-600 px-3 py-2 text-sm text-white hover:bg-emerald-500"
        >
          New Match
        </button>
      </div>
    </section>
  );
}
