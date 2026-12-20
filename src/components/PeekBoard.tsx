import type { Side } from "@/lib/game";
import { Chess } from "chess.js";

const GLYPHS: Record<string, string> = {
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟\uFE0E",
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
  const board = new Chess(fen).board();

  const order = [0, 1, 2, 3, 4, 5, 6, 7];
  const rows = side === "w" ? order : [...order].reverse();
  const cols = side === "w" ? order : [...order].reverse();

  return (
    <div className="inline-block select-none">
      {rows.map((r) => (
        <div key={r} className="flex items-center">
          {showCoords && <span className="w-4 text-xs text-stone-500"></span>}
          {cols.map((c) => {
            const sq = board[r][c];
            const dark = (r + c) % 2 === 1;
            return (
              <div
                key={c}
                className={`flex h-10 w-10 items-center justify-center text-3xl ${
                  dark ? "bg-stone-700" : "bg-stone-400"
                } ${sq?.color === "w" ? "text-white" : "text-black"}`}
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
    </div>
  );
}
