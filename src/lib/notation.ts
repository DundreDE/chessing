import { Chess } from "chess.js";

export type ParseResult =
  | { ok: true; san: string }
  | { ok: false; reason: "invalid" | "ambiguous" };

export function parseMove(chess: Chess, input: string): ParseResult {
  let s = input.trim();
  s = s.replace(/[+#!?]/g, "");
  s = s.replace(/^0-0-0$/, "O-O-O").replace(/^0-0$/, "O-O");
  s = s.replace(/=D$/i, "=Q");

  const map: Record<string, string> = { S: "N", L: "B", T: "R", D: "Q" };
  if (map[s[0]]) s = map[s[0]] + s.slice(1);

  if (!s.startsWith("O")) {
    s = /^[NBRQK]/.test(s) ? s[0] + s.slice(1).toLowerCase() : s.toLowerCase();
  }
  if (s === "") return { ok: false, reason: "invalid" };

  const legal = chess.moves();

  const clean = (m: string) => m.replace(/[+#x]/g, "");
  const target = s.replace(/x/g, "");

  const exact = legal.filter((m) => clean(m) === target);
  if (exact.length === 1) return { ok: true, san: exact[0] };

  const loose = legal.filter(
    (m) =>
      clean(m).replace(/^([NBRQK])[a-h1-8](?=[a-h][1-8])/, "$1") === target,
  );
  if (loose.length > 1) return { ok: false, reason: "ambiguous" };

  return { ok: false, reason: "invalid" };
}
