import type { Side } from "@/lib/game";

export type Endgame = {
  id: string;
  label: string;
  fen: Record<Side, string>;
};

export const ENDGAMES: Endgame[] = [
  {
    id: "kqk",
    label: "King and queen vs king",
    fen: {
      w: "4k3/8/8/8/8/8/8/3QK3 w - - 0 1",
      b: "3qk3/8/8/8/8/8/8/4K3 w - - 0 1",
    },
  },
  {
    id: "krk",
    label: "King and rook vs king",
    fen: {
      w: "4k3/8/8/8/8/8/8/R3K3 w - - 0 1",
      b: "r3k3/8/8/8/8/8/8/4K3 w - - 0 1",
    },
  },
  {
    id: "krrk",
    label: "King and two rooks vs king",
    fen: {
      w: "4k3/8/8/8/8/8/8/R3K2R w - - 0 1",
      b: "r3k2r/8/8/8/8/8/8/4K3 w - - 0 1",
    },
  },
];
