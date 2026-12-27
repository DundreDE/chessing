"use client";
import { useState } from "react";

export default function NotationHelp() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-2 text-sm">
      <button
        onClick={() => setOpen((o) => !o)}
        className="h-8 w-8 rounded-full bg-stone-800 font-bold hover:bg-stone-700"
      >
        ?
      </button>
      {open && (
        <p className="font-mono text-stone-300">
          K King · Q Queen · R Rook · B Bishop · N Knight · Pawn: no letter
        </p>
      )}
    </div>
  );
}
