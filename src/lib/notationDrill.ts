import { Chess, type Color, type Move } from "chess.js";

export type NotationItem = {
  fen: string;
  move: Move;
  side: Color;
};

export function makeNotationItem(): NotationItem {
  for (;;) {
    const chess = new Chess();
    const plies = 4 + Math.floor(Math.random() * 26);
    for (let i = 0; i < plies; i++) {
      const legal = chess.moves();
      if (!legal.length) break;
      chess.move(legal[Math.floor(Math.random() * legal.length)]);
    }
    if (chess.isGameOver()) continue;

    const legal = chess.moves({ verbose: true }).filter((m) => !m.promotion);
    if (!legal.length) continue;
    const move = legal[Math.floor(Math.random() * legal.length)];
    return { fen: chess.fen(), move, side: chess.turn() };
  }
}

const norm = (s: string) => s.trim().replace(/0/g, "0").replace(/[+#]/g, "");

export function sanMatches(input: string, san: string): boolean {
  return norm(input) === norm(san);
}
