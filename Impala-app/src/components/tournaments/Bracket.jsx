import MatchCard from "./MatchCard";

const roundOf = (m) => m.round || "Matches";

export default function Bracket({ matches, onResult, onDelete }) {
  if (matches.length === 0) return <p className="text-slate-600">No matches yet.</p>;

  const rounds = [...new Set(matches.map(roundOf))];
  return rounds.map((round) => (
    <div key={round} className="space-y-3">
      <h3 className="text-lg font-bold">{round}</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {matches.filter((m) => roundOf(m) === round).map((m) => (
          <MatchCard key={m.id} match={m} onResult={onResult} onDelete={onDelete} />
        ))}
      </div>
    </div>
  ));
}