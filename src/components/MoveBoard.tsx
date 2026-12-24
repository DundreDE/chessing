import type { Side } from "@/lib/game";
import { Chess } from "chess.js";
import { GLYPHS } from "./PeekBoard";

const FILES = "abcdefgh";

export default function MoveBoard({
  fen,
  side,
  highlight = [],
  selected = [],
  onSquare,
}: {
  fen: string;
  side: Side;
  highlight?: string[];
  selected?: string[];
  onSquare?: (square: string) => void;
}) {
  const board = new Chess(fen).board();
  const order = [0, 1, 2, 3, 4, 5, 6, 7];
  const rows = side === "w" ? order : [...order].reverse();
  const cols = side === "w" ? order : [...order].reverse();

  return (
    <div className="inline-block select-none">
      {rows.map((r) => (
        <div key={r} className="flex items-center">
          <span className="w-4 text-xs text-stone-500">{8 - r}</span>
          {cols.map((c) => {
            const name = FILES[c] + (8 - r);
            const sq = board[r][c];
            const dark = (r + c) % 2 === 1;
            const ring = selected.includes(name)
              ? "ring-2 ring-inset ring-yellow-300"
              : highlight.includes(name)
                ? "ring-2 ring-inset ring-emerald-400"
                : "";
            return (
              <div
                key={c}
                onClick={() => onSquare?.(name)}
                className={`flex h-10 w-10 items-center justify-center text-3xl ${
                  dark ? "bg-stone-700" : "bg-stone-400"
                } ${sq?.color === "w" ? "text-white" : "text-black"} ${ring} ${
                  onSquare ? "cursor-pointer" : ""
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
      <div className="flex pl-4">
        {cols.map((c) => (
          <span key={c} className="w-10 text-center text-xs text-stone-500">
            {FILES[c]}
          </span>
        ))}
      </div>
    </div>
  );
}
