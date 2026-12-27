"use client";
import { makeDiagonalItem } from "@/lib/geometry";
import QuizDrill from "./QuizDrill";

export default function DrillDiagonals({ onExit }: { onExit: () => void }) {
  return (
    <QuizDrill title="Diagonals" makeItem={makeDiagonalItem} onExit={onExit} />
  );
}
