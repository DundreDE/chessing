import { Chess } from "chess.js";
import { parseMove } from "./notation";

export type Side = "w" | "b";

export type GameResult =
  | { over: false }
  | {
      over: true;
      outcome: "win" | "loss" | "draw";
      reason:
        | "checkmate"
        | "stalemate"
        | "repetition"
        | "insufficient"
        | "fifty";
    };

export class BlindGame {
  private chess = new Chess();
  private peeks = 0;

  constructor(
    private playerSide: Side,
    startFen?: string,
  ) {
    this.chess = new Chess(startFen);
  }
  fen() {
    return this.chess.fen();
  }
  turn(): Side {
    return this.chess.turn();
  }
  sanHistory() {
    return this.chess.history();
  }
  pgn(): string {
    const res = this.result();
    if (res.over) {
      let value = "1/2-1/2";
      if (res.outcome !== "draw") {
        const playerWon = res.outcome === "win";
        const whiteWon = (this.playerSide === "w") === playerWon;
        value = whiteWon ? "1-0" : "0-1";
      }
      this.chess.setHeader("Result", value);
    }
    this.chess.setHeader(
      "White",
      this.playerSide === "w" ? "You" : "Stockfish",
    );
    this.chess.setHeader(
      "Black",
      this.playerSide === "b" ? "You" : "Stockfish",
    );
    return this.chess.pgn();
  }
  usePeek() {
    this.peeks++;
  }
  peekCount() {
    return this.peeks;
  }

  playerMove(input: string):
    | { ok: true; san: string }
    | {
        ok: false;
        reason: "invalid" | "ambiguous" | "not-your-turn" | "game-over";
      } {
    if (this.chess.isGameOver()) return { ok: false, reason: "game-over" };
    if (this.chess.turn() !== this.playerSide)
      return { ok: false, reason: "not-your-turn" };
    const r = parseMove(this.chess, input);
    if (!r.ok) return r;
    this.chess.move(r.san);
    return r;
  }

  engineMove(uci: string): string {
    const move = this.chess.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci[4],
    });

    return move.san;
  }

  result(): GameResult {
    const c = this.chess;
    if (c.isCheckmate()) {
      return {
        over: true,
        outcome: c.turn() === this.playerSide ? "loss" : "win",
        reason: "checkmate",
      };
    }

    if (c.isStalemate())
      return { over: true, outcome: "draw", reason: "stalemate" };

    if (c.isThreefoldRepetition())
      return { over: true, outcome: "draw", reason: "repetition" };

    if (c.isDrawByFiftyMoves())
      return { over: true, outcome: "draw", reason: "fifty" };

    if (c.isInsufficientMaterial())
      return { over: true, outcome: "draw", reason: "insufficient" };

    return { over: false };
  }
}
