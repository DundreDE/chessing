"use client";
import { useState } from "react";
import BoardMemoryDrill from "./BoardMemoryDrill";
import DrillCoordinate from "./DrillCoordinate";
import DrillDiagonals from "./DrillDiagonals";
import DrillKnightDistance from "./DrillKnightDistance";
import DrillNotation from "./DrillNotation";
import DrillSquareColor from "./DrillSquareColor";

type Drill =
  | "color"
  | "coord"
  | "memory"
  | "knight"
  | "diagonal"
  | "notation"
  | null;

export default function DrillsScreen({ onExit }: { onExit: () => void }) {
  const [active, setActive] = useState<Drill>(null);

  if (active === "color")
    return <DrillSquareColor onExit={() => setActive(null)} />;
  if (active === "coord")
    return <DrillCoordinate onExit={() => setActive(null)} />;
  if (active === "memory")
    return <BoardMemoryDrill onExit={() => setActive(null)} />;
  if (active === "knight")
    return <DrillKnightDistance onExit={() => setActive(null)} />;
  if (active === "diagonal")
    return <DrillDiagonals onExit={() => setActive(null)} />;
  if (active === "notation")
    return <DrillNotation onExit={() => setActive(null)} />;

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Drills</h1>
        <button className="text-sm underline" onClick={onExit}>
          Back
        </button>
      </div>
      <button
        onClick={() => setActive("color")}
        className="w-full rounded bg-stone-800 px-4 py-3 text-left hover:bg-stone-700"
      >
        Square colors
        <span className="block text-sm text-stone-400">
          Is this square light or dark?
        </span>
      </button>
      <button
        onClick={() => setActive("coord")}
        className="w-full rounded bg-stone-800 px-4 py-3 text-left hover:bg-stone-700"
      >
        Coordinate to field
        <span className="block text-sm text-stone">
          Tap the square that matches the coordinate.
        </span>
      </button>
      <button
        onClick={() => setActive("memory")}
        className="w-full rounded bg-stone-800 px-4 py-3 text-left hover:bg-stone-700"
      >
        Board from Memory
        <span className="block text-sm text-stone">
          Memorize the moves, then answer quastions about positions.
        </span>
      </button>
      <button
        onClick={() => setActive("knight")}
        className="w-full rounded bg-stone-800 px-4 py-3 text-left hover:bg-stone-700"
      >
        Knight distance
        <span className="block text-sm text-stone-400">
          How many moves between two squares?
        </span>
      </button>
      <button
        onClick={() => setActive("diagonal")}
        className="w-full rounded bg-stone-800 px-4 py-3 text-left hover:bg-stone-700"
      >
        Diagonals
        <span className="block text-sm text-stone-400">
          Saw diagonal? How far does a bishop reach?
        </span>
      </button>
      <button
        onClick={() => setActive("notation")}
        className="w-full rounded bg-stone-800 px-4 py-3 text-left hover:bg-stone-700"
      >
        Notation
        <span className="block text-sm text-stone-400">
          Write a move from the board, or play a written move.
        </span>
      </button>
    </main>
  );
}
