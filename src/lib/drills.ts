export type SquareColor = "light" | "dark";

const FILES = "abcdefgh";

export function squareColor(square: string): SquareColor {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]);
  return (file + rank) % 2 === 1 ? "dark" : "light";
}

export function randomSquare(rng: () => number = Math.random): string {
  const file = FILES[Math.floor(rng() * 8)];
  const rank = Math.floor(rng() * 8) + 1;
  return `${file}${rank}`;
}

export function squareAt(row: number, col: number): string {
  return `${FILES[col]}${8 - row}`;
}
