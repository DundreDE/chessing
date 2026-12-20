export default function MoveList({ moves }: { moves: string[] }) {
  const rows: { n: number; white: string; black?: string }[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    rows.push({ n: i / 2 + 1, white: moves[i], black: moves[i + 1] });
  }
  return (
    <ol className="space-y-1 font-mono text-sm">
      {rows.map((r) => (
        <li key={r.n}>
          {r.n}. {r.white} {r.black ?? ""}
        </li>
      ))}
    </ol>
  );
}
