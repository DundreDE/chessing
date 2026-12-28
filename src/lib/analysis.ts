import { Chess } from "chess.js";
import type { Engine } from "./engine";
import type { Side } from "./game";

export type MoveClass = "best" | "good" | "inaccuracy" | "mistake" | "blunder";

export type MoveEval = {
  ply: number;
  san: string;
  mine: boolean;
  loss: number;
  accuracy: number;
  cls: MoveClass;
};

export type Analysis = {
  evals: number[];
  moves: MoveEval[];
  accuracy: number | null;
  counts: Record<MoveClass, number>;
};

function winPercent(cp: number): number {
  const c = Math.max(-1000, Math.min(1000, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * c)) - 1);
}

function classify(loss: number): MoveClass {
  if (loss < 2) return "best";
  if (loss < 5) return "good";
  if (loss < 10) return "inaccuracy";
  if (loss < 20) return "mistake";
  return "blunder";
}

async function evalFen(engine: Engine, fen: string): Promise<number> {
  const c = new Chess(fen);
  if (c.isCheckmate()) return c.turn() === "w" ? -10000 : 10000;
  if (c.isGameOver()) return 0;
  return engine.evalute(fen);
}

export async function analyze(
  engine: Engine,
  sans: string[],
  side: Side,
  startFen?: string,
  onProgress?: (done: number, total: number) => void,
): Promise<Analysis> {
  const chess = new Chess(startFen);
  const fens = [chess.fen()];
  for (const san of sans) {
    chess.move(san);
    fens.push(chess.fen());
  }

  const evals: number[] = [];
  for (let i = 0; i < fens.length; i++) {
    evals.push(await evalFen(engine, fens[i]));
    onProgress?.(i + 1, fens.length);
  }

  const counts: Record<MoveClass, number> = {
    best: 0,
    good: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0,
  };

  const moves: MoveEval[] = [];
  let sum = 0;
  let mine = 0;

  for (let i = 0; i < sans.length; i++) {
    const mover: Side = fens[i].split(" ")[1] === "w" ? "w" : "b";
    const sign = mover === "w" ? 1 : -1;
    const before = winPercent(sign * evals[i]);
    const after = winPercent(sign * evals[i + 1]);
    const loss = Math.max(0, before - after);
    const accuracy = Math.max(
      0,
      Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669),
    );
    const cls = classify(loss);
    const isMine = mover === side;

    moves.push({ ply: i + 1, san: sans[i], mine: isMine, loss, accuracy, cls });
    if (isMine) {
      counts[cls] += 1;
      sum += accuracy;
      mine += 1;
    }
  }
  return { evals, moves, accuracy: mine > 0 ? sum / mine : null, counts };
}
