"use client";
import { Engine } from "@/lib/engine";
import { Chess } from "chess.js";
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    Engine.create()
      .then((e) => e.bestMove(new Chess().fen(), 3))
      .then((m) => console.log("Engines turn:", m))
      .catch((err) => console.error(err));
  }, []);
  return <p>See console</p>;
}
