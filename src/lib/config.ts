import type { Side } from "./game";
import type { EngineLevel } from "./levels";

export type BlindStage = 1 | 2 | 3 | 4 | 5;

export type GameConfig = {
  side: Side;
  level: EngineLevel;
  stage: BlindStage;
  maxPeeks: number | null;
  startFen: string | null;
};
