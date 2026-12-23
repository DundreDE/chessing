import { Chess } from "chess.js";

export type AssistLevel = "board" | "pieces" | "moves" | "none";

const ORDER = ["k", "q", "r", "b", "n", "p"];

export function pieceList(fen: string): { w: string[]; b: string[] } {
  const chess = new Chess(fen);
  const cells = chess
    .board()
    .flat()
    .flatMap((c) => (c ? [c] : []));
  cells.sort(
    (a, b) =>
      ORDER.indexOf(a.type) - ORDER.indexOf(b.type) ||
      a.square.localeCompare(b.square),
  );
  const out: { w: string[]; b: string[] } = { w: [], b: [] };
  for (const c of cells) {
    out[c.color].push((c.type === "p" ? "" : c.type.toUpperCase()) + c.square);
  }
  return out;
}
