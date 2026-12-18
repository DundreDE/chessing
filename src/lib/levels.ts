export type EngineLevel = 1 | 2 | 3 | 4 | 5;

const SETTINGS: Record<EngineLevel, { skill: number; movetimeMs: number }> = {
  1: { skill: 0, movetimeMs: 200 },
  2: { skill: 4, movetimeMs: 300 },
  3: { skill: 8, movetimeMs: 500 },
  4: { skill: 12, movetimeMs: 800 },
  5: { skill: 16, movetimeMs: 1000 },
};

export function levelSettings(level: EngineLevel) {
  return SETTINGS[level];
}
