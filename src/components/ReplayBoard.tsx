"use client";
import type { Side } from "@/lib/game";
import type { Frame } from "@/lib/replay";
import { GLYPHS } from "./PeekBoard";

const SIZE = 40;
const FILES = "abcdefgh";

function pos(square: string, side: Side) {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  const col = side === "w" ? file : 7 - file;
  const row = side === "w" ? 7 - rank : rank;
  return { x: col * SIZE, y: row * SIZE };
}

export default function ReplayBoard({
  frames,
  index,
  side,
}: {
  frames: Frame[];
  index: number;
  side: Side;
}) {
  const current = frames[index];
  const order = [0, 1, 2, 3, 4, 5, 6, 7];

  const pieces = frames[0].pieces.map((base) => {
    let p = current.pieces.find((x) => x.id === base.id);
    const alive = p !== undefined;
    if (!p) {
      for (let i = index - 1; i >= 0 && !p; i--) {
        p = frames[i].pieces.find((x) => x.id === base.id);
      }
    }
    return { id: base.id, piece: p ?? base, alive };
  });

  return (
    <div className="inline-block select-none">
      <div className="flex">
        <div className="flex flex-col">
          {order.map((row) => (
            <span
              key={row}
              className="flex h-10 w-4 items-center text-xs text-stone-500"
            >
              {side === "w" ? 8 - row : row + 1}
            </span>
          ))}
        </div>
        <div className="relative" style={{ width: 8 * SIZE, height: 8 * SIZE }}>
          <div className="grid grid-cols-8">
            {order.map((row) =>
              order.map((col) => {
                const file = side === "w" ? col : 7 - col;
                const rank = side === "w" ? 7 - row : row;
                const name = FILES[file] + (rank + 1);
                const dark = (file + rank) % 2 === 0;
                const marked = name === current.from || name === current.to;
                return (
                  <div
                    key={name}
                    className={`h-10 w-10 ${
                      dark ? "bg-stone-700" : "bg-stone-400"
                    } ${marked ? "ring-2 ring-inset ring-emerald-400" : ""}`}
                  />
                );
              }),
            )}
          </div>

          {pieces.map(({ id, piece, alive }) => {
            const { x, y } = pos(piece.square, side);
            return (
              <div
                key={id}
                className={`pointer-events-none absolute left-0 top-0 flex h-10 w-10 items-center justify-center text-3xl transition-[transform,opacity] duration-300 ease-in-out ${
                  piece.color === "w" ? "text-white" : "text-black"
                }`}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  opacity: alive ? 1 : 0,
                  textShadow: piece.color === "w" ? "0 0 3px black" : undefined,
                }}
              >
                {GLYPHS[piece.type]}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex pl-4">
        {order.map((col) => (
          <span key={col} className="w-10 text-center text-xs text-stone-500">
            {FILES[side === "w" ? col : 7 - col]}
          </span>
        ))}
      </div>
    </div>
  );
}
