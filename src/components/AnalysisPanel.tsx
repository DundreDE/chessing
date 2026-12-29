"use client";
import { type Analysis, type MoveClass } from "@/lib/analysis";
import type { Side } from "@/lib/game";
import { useState } from "react";

const ORDER: MoveClass[] = ["best", "good", "inaccuracy", "mistake", "blunder"];
const LABEL: Record<MoveClass, string> = {
  best: "Best",
  good: "Good",
  inaccuracy: "Inaccuracies",
  mistake: "Mistakes",
  blunder: "Blunders",
};

export default function AnalysisPanel({
  moves,
  side,
  startFen,
  onDone,
}: {
  moves: string[];
  side: Side;
  startFen?: string | null;
  onDone?: (a: Analysis) => void;
}) {
  const [state, setState] = useState<"idle" | "running" | "done" | "error">(
    "idle",
  );
  const [progress, setProgress] = useState({ done: 0, total: 0 });
}
