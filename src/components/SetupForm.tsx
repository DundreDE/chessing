"use client";
import type { BlindStage, GameConfig } from "@/lib/config";
import { ENDGAMES } from "@/lib/endgames";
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
      <h2 className="text-sm font-semibold text-stone-400">{props.title}</h2>
      <div className="flex flex-wrap gap-2">
        {props.options.map((o) => (
          <button
            key={o.value}
            onClick={() => props.onChange(o.value)}
            className={`rounded px-3 py-2 text-sm ${
              props.value === o.value
                ? "bg-emerald-600 text-white"
                : "bg-stone-800 text-stone-300 hover:bg-stone-700"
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
  onDrills,
}: {
  onStart: (c: GameConfig) => void;
  onDrills: () => void;
}) {
  const [side, setSide] = useState<SideChoice>("w");
  const [level, setLevel] = useState<EngineLevel>(3);
  const [stage, setStage] = useState<BlindStage>(4);
  const [peeks, setPeeks] = useState(3);
  const [endgame, setEndgame] = useState("none");
  const [against, setAgainst] = useState<"engine" | "locale">("engine");
 
  function start() {
    const realSide: Side =
      side === "random" ? (Math.random() < 0.5 ? "w" : "b") : side;
    const eg = ENDGAMES.find((e) => e.id === endgame);
    onStart({
      side: realSide,
      level,
      stage,
      maxPeeks: stage >= 3 && peeks !== 0 ? peeks : null,
      startFen: eg ? eg.fen[realSide] : null,
    });
  }

  return (
    <main className="mx-auto max-w-md space-y-6 p-6">
      <h1 className="text-2xl font-bold">Chess in Your Head</h1>

      <Group
        title="Your side"
        value={side}
        onChange={setSide}
        options={[
          { value: "w", label: "White" },
          { value: "b", label: "Black" },
          { value: "random", label: "Random" },
        ]}
      
      />
      {/* < Group
        title= "Locale or against Engine?"
        value={against}
        onChange={setAgainst}
        options={[
          {value: "locale", label: "Locale"},
          {value: "engine", label: "Engine"},
        ]}
        /> */}
      {against == "engine" && (
      <Group
        title="Engine strength"
        value={level}
        onChange={setLevel}
        options={([1, 2, 3, 4, 5] as EngineLevel[]).map((l) => ({
          value: l,
          label: String(l),
        }))}
      />
      )}
      <Group
        title="Blind-Stage"
        value={stage}
        onChange={setStage}
        options={[
          { value: 1, label: "Board visible" },
          { value: 2, label: "Only figures" },
          { value: 3, label: "Piece list" },
          { value: 4, label: "Move list" },
          { value: 5, label: "No help" },
        ]}
      />
      {stage >= 3 && (
        <Group
          title="Peeks per game"
          value={peeks}
          onChange={setPeeks}
          options={[
            { value: 1, label: "1" },
            { value: 3, label: "3" },
            { value: 5, label: "5" },
            { value: 0, label: "Unlimited" },
          ]}
        />
      )}
      <Group
        title="Start position"
        value={endgame}
        onChange={setEndgame}
        options={[
          { value: "none", label: "Normal game" },
          ...ENDGAMES.map((e) => ({ value: e.id, label: e.label })),
        ]}
      />
      <button
        onClick={start}
        className="w-full rounded bg-emerald-400 py-3 font-bold text-white hover:bg-emerald-500"
      >
        Start the match
      </button>
      <button
        onClick={onDrills}
        className="w-full rounded bg-stone-800 py-3 font-semibold hover:bg-stone-700"
      >
        Drills
      </button>
    </main>
  );
}
