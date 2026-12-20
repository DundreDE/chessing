"use client";
import { useEffect, useRef, useState } from "react";

export default function MoveInput({
  disabled,
  onSubmit,
}: {
  disabled: boolean;
  onSubmit: (text: string) => Promise<string | null>;
}) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = await onSubmit(text);
    setError(err ?? "");
    if (!err) setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        placeholder="Your Turn"
        autoComplete="off"
        autoCapitalize="off"
        className="w-full rounded bg-stone-800 px-3 py-2 font-mono disabled:opacity-50"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </form>
  );
}
