export type QuizItem = { prompt: string; options: string[]; answer: string };

const FILES = "abcdefgh";
const rand = (n: number) => Math.floor(Math.random() * n);
const sq = (x: number, y: number) => FILES[x] + (y + 1);
const xy = (s: string): [number, number] => [
  FILES.indexOf(s[0]),
  Number(s[1]) - 1,
];
const inside = (x: number, y: number) => x >= 0 && x < 8 && y >= 0 && y < 8;
const randomSquare = () => sq(rand(8), rand(8));

const KNIGHT = [
  [1, 2],
  [2, 1],
  [-1, 2],
  [-2, 1],
  [1, -2],
  [2, -1],
  [-1, -2],
  [-2, -1],
];

export function knightDistance(from: string, to: string): number {
  const [fx, fy] = xy(from);
  const [tx, ty] = xy(to);
  const dist = Array.from({ length: 8 }, () => Array<number>(8).fill(-1));
  dist[fx][fy] = 0;
  const queue: [number, number][] = [[fx, fy]];
  while (queue.length) {
    const [x, y] = queue.shift()!;
    if (x === tx && y === ty) return dist[x][y];
    for (const [dx, dy] of KNIGHT) {
      const nx = x + dx;
      const ny = y + dy;
      if (inside(nx, ny) && dist[nx][ny] === -1) {
        dist[nx][ny] = dist[x][y] + 1;
        queue.push([nx, ny]);
      }
    }
  }
  return -1;
}

export function makeKnightItem(): QuizItem {
  const a = randomSquare();
  let b = randomSquare();
  while (b === a) b = randomSquare();
  return {
    prompt: `Minimum knight moves from ${a} to ${b}?`,
    options: ["1", "2", "3", "4", "5", "6"],
    answer: String(knightDistance(a, b)),
  };
}

function bishopSquares(from: string): string[] {
  const [x, y] = xy(from);
  const out: string[] = [];
  for (const [dx, dy] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    let nx = x + dx;
    let ny = y + dy;
    while (inside(nx, ny)) {
      out.push(sq(nx, ny));
      nx += dx;
      ny += dy;
    }
  }
  return out;
}

function sameDiagonal(a: string, b: string): boolean {
  const [ax, ay] = xy(a);
  const [bx, by] = xy(b);
  const dx = Math.abs(ax - bx);
  return dx !== 0 && dx === Math.abs(ay - by);
}

export function makeDiagonalItem(): QuizItem {
  const a = randomSquare();

  if (Math.random() < 0.5) {
    let b: string;
    if (Math.random() < 0.5) {
      const list = bishopSquares(a);
      b = list[rand(list.length)];
    } else {
      b = randomSquare();
      while (b === a) b = randomSquare();
    }
    return {
      prompt: `Are ${a} and ${b} on the same diagonal?`,
      options: ["Yes", "No"],
      answer: sameDiagonal(a, b) ? "Yes" : "No",
    };
  }

  const count = bishopSquares(a).length;
  const start = Math.min(10, Math.max(7, count - rand(4)));
  return {
    prompt: `How many square does a bishop on ${a} attack on an empty board?`,
    options: [0, 1, 2, 3].map((i) => String(start + i)),
    answer: String(count),
  };
}
