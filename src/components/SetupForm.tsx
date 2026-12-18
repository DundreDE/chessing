"use client";
import type { BlindStage, GameConfig } from "@/lib/config";
import type { Side } from "@/lib/game";
import type { EngineLevel } from "@/lib/levels";
import { useState } from "react";

type SideChoice = Side | "random";

function Group<T extends string | number>(props: {
  title: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="space-y-2">
      <h2 className="text-sm font-semibold text-zinc-400">{props.title}</h2>
      <div className="flex flex-wrap gap-2">
        {props.options.map((o) => (
          <button
            key={o.value}
            onClick={() => props.onChange(o.value)}
            className={`rounded px-3 py-2 text-sm ${
              props.value === o.value
                ? "bg-emerald-600 text-white"
                : "bg-stone-800 text-stone-300 hover:bg-zinc-700"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SetupForm({
  onStart,
}: {
  onStart: (c: GameConfig) => void;
}) {
  const [side, setSide] = useState<SideChoice>("w");
  const [level, setLevel] = useState<EngineLevel>(3);
  const [stage, setStage] = useState<BlindStage>(3);

  function start() {
    const realSide: Side =
      side === "random" ? (Math.random() < 0.5 ? "w" : "b") : side;
    onStart({ side: realSide, level, stage });
  }

  return (
    <main className="mx-auto max-w-md space-y-6 p-6">
      <h1 className="text-2xl font-bold">Chess in Your Head</h1>
    </main>
  );
}
