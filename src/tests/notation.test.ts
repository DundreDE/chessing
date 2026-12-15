import { parseMove } from "@/lib/notation";
import { Chess } from "chess.js";
import { expect, test } from "vitest";

test("German figures", () => {
  expect(parseMove(new Chess(), "Sf3")).toEqual({ ok: true, san: "Nf3" });
});

test("english Figure", () => {
  expect(parseMove(new Chess(), "Nf3")).toEqual({ ok: true, san: "Nf3" });
});

test("Pawn", () => {
  expect(parseMove(new Chess(), "E4")).toEqual({ ok: true, san: "e4" });
});

test("Something at the End going to ignored", () => {
  expect(parseMove(new Chess(), "e4!?")).toMatchObject({ ok: true });
});
test("empty Input", () => {
  expect(parseMove(new Chess(), "  ")).toEqual({
    ok: false,
    reason: "invalid",
  });
});
test("illegal Turn", () => {
  expect(parseMove(new Chess(), "e5")).toEqual({
    ok: false,
    reason: "invalid",
  });
});

test("Rochade with Zeros", () => {
  const chess = new Chess("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1");
  expect(parseMove(chess, "0-0")).toEqual({ ok: true, san: "O-O" });
});
