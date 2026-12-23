"use client";
import { makeKnightItem } from "@/lib/geometry";
import QuizDrill from "./QuizDrill";

export default function DrillKnightDistance({
  onExit,
}: {
  onExit: () => void;
}) {
  return (
    <QuizDrill
      title="Knight distance"
      makeItem={makeKnightItem}
      onExit={onExit}
    />
  );
}
