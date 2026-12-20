"use client";
import GameScreen from "@/components/GameScreen";
import SetupForm from "@/components/SetupForm";
import type { GameConfig } from "@/lib/config";
import { useState } from "react";

export default function Page() {
  const [config, setConfig] = useState<GameConfig | null>(null);

  if (!config) return <SetupForm onStart={setConfig} />;

  return <GameScreen config={config} onExit={() => setConfig(null)} />;
}
