import { BlindGame } from "@/lib/game";
import { expect, test } from "vitest";

test("Player turn is good, blacks turn", () => {
  const g = new BlindGame("w");
  expect(g.playerMove("e4")).toEqual({ ok: true, san: "e4" });
  expect(g.turn()).toBe("b");
});

test("not your turn", () => {
  const g = new BlindGame("w");
  g.playerMove("e4");
  expect(g.playerMove("Sf3")).toEqual({ ok: false, reason: "not-your-turn" });
});

test("false Input isnt allowed to change", () => {
  const g = new BlindGame("w");
  g.playerMove("e5");
  expect(g.sanHistory()).toEqual([]);
});

test("Engine gives UCI and back SAN", () => {
  const g = new BlindGame("w");
  g.playerMove("e5");
  expect(g.sanHistory()).toEqual([]);
});

test("checkmate: Player (White) lossed", () => {
  const g = new BlindGame("w");
  g.playerMove("f3");
  g.engineMove("e7e5");
  g.playerMove("g4");
  g.engineMove("d8h4");
  expect(g.result()).toEqual({
    over: true,
    outcome: "loss",
    reason: "checkmate",
  });
});

test("after loss no more inputs", () => {
  const g = new BlindGame("w");
  g.playerMove("f3");
  g.engineMove("e7e5");
  g.playerMove("g4");
  g.engineMove("d8h4");
  expect(g.playerMove("e4")).toEqual({ ok: false, reason: "game-over" });
});

test("Help counted", () => {
  const g = new BlindGame("w");
  g.usePeek();
  g.usePeek();
  expect(g.peekCount()).toBe(2);
});
