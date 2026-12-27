import type { Side } from "@/lib/game";
import { Chess } from "chess.js";
import { useState } from "react";

export const GLYPHS: Record<string, string> = {
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟\uFE0E",
};

const INFO: Record<string, { name: string; en?: string; de?: string }> = {
  k: { name: "King / König", en: "K", de: "K" },
  q: { name: "Queen / Dame", en: "Q", de: "D" },
  r: { name: "Rook / Turm", en: "R", de: "T" },
  b: { name: "Bishop / Läufer", en: "B", de: "L" },
  n: { name: "Knight / Springer", en: "N", de: "S" },
  p: { name: "Pawn / Bauer" },
};

const FILES = "abcdefgh";

export default function PeekBoard({
  fen,
  side,
  showCoords,
}: {
  fen: string;
  side: Side;
  showCoords: boolean;
}) {
  const [sel, setSel] = useState<{ fen: string; r: number; c: number } | null>(
    null,
  );
  const selected = sel && sel.fen === fen ? sel : null;
  const board = new Chess(fen).board();

  const order = [0, 1, 2, 3, 4, 5, 6, 7];
  const rows = side === "w" ? order : [...order].reverse();
  const cols = side === "w" ? order : [...order].reverse();

  let infoText = "";
  if (selected) {
    const square = FILES[selected.c] + (8 - selected.r);
    const piece = board[selected.r][selected.c];
    if (!piece) {
      infoText = `Square ${square}`;
    } else {
      const i = INFO[piece.type];
      infoText = i.en
        ? `${i.name}: ${i.en} (English), ${i.de} (German), on ${square}`
        : `${i.name}: no letter, just the target square, on ${square}`;
    }
  }

  return (
    <div className="inline-block select-none">
      {rows.map((r) => (
        <div key={r} className="flex items-center">
          {showCoords && (
            <span className="w-4 text-xs text-stone-500">{8 - r}</span>
          )}
          {cols.map((c) => {
            const sq = board[r][c];
            const dark = (r + c) % 2 === 1;
            const isSel = selected?.r === r && selected?.c === c;
            return (
              <div
                key={c}
                onClick={() => setSel(isSel ? null : { fen, r, c })}
                className={`flex h-10 w-10 items-center justify-center text-3xl ${
                  dark ? "bg-stone-700" : "bg-stone-400"
                } ${sq?.color === "w" ? "text-white" : "text-black"} ${
                  isSel ? "ring-2 ring-inset ring-emerald-400" : ""
                }`}
                style={
                  sq?.color === "w"
                    ? { textShadow: "0 0 3px black" }
                    : undefined
                }
              >
                {sq ? GLYPHS[sq.type] : ""}
              </div>
            );
          })}
        </div>
      ))}
      {showCoords && (
        <div className="flex pl-4">
          {cols.map((c) => (
            <span key={c} className="w-10 text-center text-xs text-stone-500">
              {FILES[c]}
            </span>
          ))}
        </div>
      )}
      <p className="mt-2 min-h-5 text-sm text-emerald-300">{infoText}</p>
    </div>
  );
}
