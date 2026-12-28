import { Chess } from "chess.js";

export type RPiece = {
  id: number;
  color: "w" | "b";

  type: string;
  square: string;
};

export function startPiece(fen?: string): RPiece[] {
  const out: RPiece[] = [];
  const board = new Chess(fen).board();
  for (const row of board) {
    for (const sq of row) {
      if (sq) {
        out.push({
          id: out.length,
          color: sq.color,
          type: sq.type,
          square: sq.square,
        });
      }
    }
  }
  return out;
}

export function applyMove(
  pieces: RPiece[],
  from: string,
  to: string,
): RPiece[] {
  return pieces
    .filter((p) => p.square !== to)
    .map((p) => (p.square === from ? { ...p, square: to } : p));
}

export type Frame = {
  pieces: RPiece[];
  from?: string;
  to?: string;
};

export function buildFrames(sans: string[], startFen?: string): Frame[] {
  const chess = new Chess(startFen);
  const frames: Frame[] = [{ pieces: startPiece(startFen) }];

  for (const san of sans) {
    const m = chess.move(san);
    const last = frames[frames.length - 1];
    let pieces = applyMove(last.pieces, m.from, m.to);

    const rank = m.from[1];
    if (m.flags.includes("k")) {
      pieces = applyMove(pieces, "h" + rank, "f" + rank);
    }
    if (m.flags.includes("q")) {
      pieces = applyMove(pieces, "a" + rank, "d" + rank);
    }

    if (m.flags.includes("e")) {
      const captured = m.to[0] + m.from[1];
      pieces = pieces.filter((p) => p.square !== captured);
    }

    const promo = m.promotion;
    if (promo) {
      pieces = pieces.map((p) =>
        p.square === m.to ? { ...p, type: promo } : p,
      );
    }

    frames.push({
      pieces,
      from: m.from,
      to: m.to,
    });
  }
  return frames;
}
