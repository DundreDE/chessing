import { levelSettings, type EngineLevel } from "./levels";

export class Engine {
  private constructor(private worker: Worker) {}

  static create(): Promise<Engine> {
    return new Promise((resolve, reject) => {
      const worker = new Worker("/stockfish/stockfish-19-lite-single.js");
      const fail = () => {
        clearTimeout(timer);
        worker.terminate();
        reject(new Error("engine-load-failed"));
      };

      const timer = setTimeout(fail, 10000);
      worker.onerror = fail;

      worker.onmessage = (e) => {
        const line = String(e.data);
        if (line === "uciok") worker.postMessage("isready");
        if (line === "readyok") {
          clearTimeout(timer);
          resolve(new Engine(worker));
        }
      };
      worker.postMessage("uci");
    });
  }

  bestMove(fen: string, level: EngineLevel): Promise<string> {
    const { skill, movetimeMs } = levelSettings(level);
    return new Promise((resolve, reject) => {
      this.worker.onerror = () => reject(new Error("engine-crashed"));
      this.worker.onmessage = (e) => {
        const line = String(e.data);
        if (line.startsWith("bestmove")) resolve(line.split(" ")[1]);
      };

      this.worker.postMessage(`setoption name Skill Level value ${skill}`);
      this.worker.postMessage(`position fen ${fen}`);
      this.worker.postMessage(`go movetime ${movetimeMs}`);
    });
  }

  evalute(fen: string, depth = 12): Promise<number> {
    const whiteToMove = fen.split(" ")[1] === "w";
    return new Promise((resolve, reject) => {
      let score = 0;
      this.worker.onerror = () => reject(new Error("engine-crashed"));
      this.worker.onmessage = (e) => {
        const line = String(e.data);
        if (line.startsWith("info") && line.includes(" score ")) {
          const m = line.match(/score (cp|mate) (-?\d+)/);
          if (m) {
            const v = Number(m[2]);
            score = m[1] === "cp" ? v : v > 0 ? 10000 - v : -10000 - v;
          }
        }
        if (line.startsWith("bestmove")) {
          resolve(whiteToMove ? score : -score);
        }
      };

      this.worker.postMessage("setoption name Skill level value 20");
      this.worker.postMessage(`position fen ${fen}`);
      this.worker.postMessage(`go depth ${depth}`);
    });
  }

  dispose() {
    this.worker.terminate();
  }
}
