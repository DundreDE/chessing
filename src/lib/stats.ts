export type MoveStat = {
  ms: number;
  illegal: number;
  peeks: number;
};

export type Summary = {
  moves: number;
  illegal: number;
  avgSeconds: number;
  slowestSeconds: number;
  slowestMove: number;
};

export function summarize(stats: MoveStat[]): Summary | null {
  if (stats.length === 0) return null;
  const total = stats.reduce((sum, m) => sum + m.ms, 0);
  let slowest = 0;
  stats.forEach((m, i) => {
    if (m.ms > stats[slowest].ms) slowest = i;
  });
  return {
    moves: stats.length,
    illegal: stats.reduce((sum, m) => sum + m.illegal, 0),
    avgSeconds: total / stats.length / 1000,
    slowestSeconds: stats[slowest].ms / 1000,
    slowestMove: slowest + 1,
  };
}
