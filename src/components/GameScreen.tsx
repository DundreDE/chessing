"use client";
import type { GameConfig } from "@/lib/config";
import { Engine } from "@/lib/engine";
import { BlindGame, type GameResult } from "@/lib/game";
import { useEffect, useRef, useState } from "react";
import MoveInput from "./MoveInput";
import MoveList from "./MoveList";
import PeekBoard from "./PeekBoard";
import ResultPanel from "./ResultPanel";

type Status = "loading" | "ready" | "thinking" | "error";

export default function GameScreen({
  config,
  onExit,
}: {
  config: GameConfig;
  onExit: () => void;
}) {
  const gameRef = useRef<BlindGame | null>(null);
  const engineRef = useRef<Engine | null>(null);

  const [moves, setMoves] = useState<string[]>([]);
  const [result, setResult] = useState<GameResult>({ over: false });
  const [status, setStatus] = useState<Status>("loading");
  const [fen, setFen] = useState("");
  const [peeking, setPeeking] = useState(false);
  const [peekCount, setPeekCount] = useState(0);
  const [pgn, setPgn] = useState("");

  function sync(game: BlindGame) {
    setMoves(game.sanHistory());
    setResult(game.result());
    setFen(game.fen());
    setPgn(game.pgn());
  }

  async function engineTurn() {
    const game = gameRef.current!;
    const engine = engineRef.current!;
    setStatus("thinking");
    try {
      const uci = await engine.bestMove(game.fen(), config.level);
      game.engineMove(uci);
      sync(game);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    let cancelled = false;
    let engine: Engine | null = null;

    const game = new BlindGame(config.side);
    gameRef.current = game;
    sync(game);
    setStatus("loading");

    Engine.create()
      .then(async (e) => {
        if (cancelled) {
          e.dispose();
          return;
        }
        engine = e;
        engineRef.current = e;
        if (config.side === "b") await engineTurn();
        else setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      engine?.dispose();
    };
  }, [config]);

  async function handleMove(text: string): Promise<string | null> {
    const game = gameRef.current;
    if (!game || status !== "ready") return "Please wait a moment.";
    const r = game.playerMove(text);
    if (!r.ok) {
      return r.reason === "ambiguous"
        ? "Turn not clearly defined."
        : "Turn not possible.";
    }
    sync(game);
    if (game.result().over) return null;
    await engineTurn();
    return null;
  }

  function handlePeek() {
    const game = gameRef.current;
    if (!game || peeking) return;
    game.usePeek();
    setPeekCount(game.peekCount());
    setPeeking(true);
  }
  useEffect(() => {
    if (!peeking) return;
    const t = setTimeout(() => setPeeking(false), 3000);
    return () => clearTimeout(t);
  }, [peeking]);

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Blind-Match</h1>
        <button className="text-sm underline" onClick={onExit}>
          End Match
        </button>
      </div>

      {status === "loading" && (
        <p className="text-stone-400">Engine is loading ...</p>
      )}
      {status === "thinking" && (
        <p className="text-stone-400">Engine is thinking ...</p>
      )}
      {status === "error" && (
        <p className="text-red-400">
          Engine could not load.{" "}
          <button className="underline" onClick={() => location.reload()}>
            Reload
          </button>
        </p>
      )}

      {result.over && (
        <ResultPanel
          result={result}
          peekCount={peekCount}
          showPeeks={config.stage === 3}
          pgn={pgn}
          onNewGame={onExit}
        />
      )}

      {fen && (config.stage !== 3 || peeking) && (
        <PeekBoard
          fen={fen}
          side={config.side}
          showCoords={config.stage !== 2}
        />
      )}

      {config.stage === 3 && (
        <div className="flex items-center gap-3">
          <button
            onClick={handlePeek}
            disabled={peeking || result.over || status === "loading"}
            className="rounded bg-stone-800 px-3  py-2 text-sm hover:bg-stone-700 disabled:opacity-50"
          >
            Show board (3s)
          </button>
          <span className="text-sm text-stone-400">
            Peeks used: {peekCount}
          </span>
        </div>
      )}

      <MoveList moves={moves} />
      <MoveInput
        disabled={status !== "ready" || result.over}
        onSubmit={handleMove}
      />
    </main>
  );
}
