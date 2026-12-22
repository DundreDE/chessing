import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";

export type Question =
  | { kind: "pieceAt"; square: Square; answer: string }
  | { kind: "whereIs"; type: "k" | "q"; color: Color; answer: string };

export type Round = { moves: string[]; questions: Question[] };

export const TYPE_EN: Record<PieceSymbol, string> = {
  p: "Pawn",
  n: "Knight",
  b: "Bishop",
  r: "Rook",
  q: "Queen",
  k: "King",
};
export const COLOR_EN: Record<Color, string> = { w: "White", b: "Black" };

function randomGame(plies: number) {
  for (;;) {
    const chess = new Chess();
    const moves: string[] = [];
    for (let i = 0; i < plies; i++) {
      const legal = chess.moves();
      if (!legal.length) break;
      const san = legal[Math.floor(Math.random() * legal.length)];
      chess.move(san);
      moves.push(san);
    }
    if (moves.length === plies) return { chess, moves };
  }
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function buildRound(plies: number, nQuestions = 3): Round {
  const { chess, moves } = randomGame(plies);
  const cells = chess.board().flat();
  const occupied = cells.flatMap((c) => (c ? [c] : []));
  const empty = chess
    .board()
    .flatMap((row, r) =>
      row.flatMap((c, f) => (c ? [] : [("abcdefgh"[f] + (8 - r)) as Square])),
    );

  const questions: Question[] = [];
  for (let i = 0; i < nQuestions; i++) {
    const roll = Math.random();
    if (roll < 0.25) {
      const target = pick(
        occupied.filter((c) => c.type === "k" || c.type === "q"),
      );

      questions.push({
        kind: "whereIs",
        type: target.type as "k" | "q",
        color: target.color,
        answer: target.square,
      });
    } else if (roll < 0.8) {
      const c = pick(occupied);
      questions.push({
        kind: "pieceAt",
        square: c.square,
        answer: c.color + c.type,
      });
    } else {
      questions.push({
        kind: "pieceAt",
        square: pick(empty),
        answer: "empty",
      });
    }
  }

  return { moves, questions };
}

export function questionText(q: Question): string {
  if (q.kind === "pieceAt") return `What is on ${q.square}?`;
  return `Where is the ${COLOR_EN[q.color].toLowerCase()} ${TYPE_EN[q.type].toLowerCase()}?`;
}

export function answerLabel(key: string): string {
  if (key === "empty") return "empty";
  if (key.length === 2 && "wb".includes(key[0]) && "pnbrqk".includes(key[1])) {
    return `${COLOR_EN[key[0] as Color]} ${TYPE_EN[key[1] as PieceSymbol]}`;
  }
  return key;
}

export function moveLabel(index: number, san: string): string {
  const nr = Math.floor(index / 2) + 1;
  return `${nr}${index % 2 === 0 ? "." : "..."} ${san}`;
}

const SPOKEN: Record<string, string> = {
  N: "Knight",
  B: "Bishop",
  R: "Rook",
  Q: "Queen",
  K: "King",
};

export function spokenMove(san: string): string {
  const check = san.endsWith("#")
    ? " checkmate"
    : san.endsWith("+")
      ? " check"
      : "";
  const core = san.replace(/[+#]/g, "");
  if (core === "O-O") return "castles kingside" + check;
  if (core === "O-O-O") return "castles queenside" + check;
  const promo = core.match(/=([NBRQ])/);
  const body = core.replace(/=[NBRQ]/, "");
  const words = body
    .split("")
    .map((ch) => (ch === "x" ? "takes" : (SPOKEN[ch] ?? ch)));
  return (
    words.join(" ") + (promo ? ` promotes to ${SPOKEN[promo[1]]}` : "") + check
  );
}

export function speak(text: string, rate = 0.9) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  window.speechSynthesis.speak(u);
}
