"use client";
import DrillsScreen from "@/components/DrillScreen";
import GameScreen from "@/components/GameScreen";
import MemorizeGate from "@/components/MemorizeGate";
import SetupForm from "@/components/SetupForm";
import type { GameConfig } from "@/lib/config";
import { useState } from "react";

export default function Page() {
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [drills, setDrills] = useState(false);

  if (config)
    return (
      <MemorizeGate startFen={config.startFen} side={config.side}>
        <GameScreen config={config} onExit={() => setConfig(null)} />
      </MemorizeGate>
    );
  if (drills) return <DrillsScreen onExit={() => setDrills(false)} />;
  return <SetupForm onStart={setConfig} onDrills={() => setDrills(true)} />;
}
