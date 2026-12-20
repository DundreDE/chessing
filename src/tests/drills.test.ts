import { expect, test } from "vitest";
import { randomSquare, squareAt, squareColor } from "../lib/drills";

test("Squarefields", () => {
  expect(squareColor("a1")).toBe("dark");
  expect(squareColor("h1")).toBe("light");
  expect(squareColor("a8")).toBe("light");
  expect(squareColor("h8")).toBe("dark");
});

test("Fields in the middle", () => {
  expect(squareColor("d4")).toBe("dark");
  expect(squareColor("e4")).toBe("light");
  expect(squareColor("e5")).toBe("dark");
});

test("randomSquare get good Fields?", () => {
  for (let i = 0; i < 200; i++) expect(randomSquare()).toMatch(/^[a-h][1-8]$/);
});

test("randomSquare uses randomnes: at the outer Place", () => {
  const rng = (vals: number[]) => () => vals.shift()!;
  expect(randomSquare(rng([0, 0]))).toBe("a1");
  expect(randomSquare(rng([0.999, 0.999]))).toBe("h8");
});

test("squareAt maps the drawn board to square names", () => {
  expect(squareAt(0, 0)).toBe("a8");
  expect(squareAt(0, 7)).toBe("h8");
  expect(squareAt(7, 0)).toBe("a1");
  expect(squareAt(7, 7)).toBe("h1");
});

test("squareAT fitss together with squareColor", () => {
  expect(squareColor(squareAt(7, 0))).toBe("dark");
  expect(squareColor(squareAt(7, 7))).toBe("light");
});
