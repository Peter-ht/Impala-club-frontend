import Card from "../components/Card";
import { useTournaments } from "../hooks/useTournaments";

export default function Scores() {
  const { tournaments, matches, loading, error } = useTournaments();
  const tournamentName = Object.fromEntries(tournaments.map((t) => [t.id, t.name]));
  const played = matches.filter((m) => m.winner_id !== null);
  const bold = (m, id) => (m.winner_id === id ? "font-bold" : "");

  return (
    <>
      <h1 className="text-3xl font-bold">Scores</h1>
      {error && <p className="rounded-md bg-black p-3 text-sm text-lime-300">{error}</p>}
      <Card title="Results">
        {loading && <p className="text-slate-600">Loading…</p>}
        {!loading && played.length === 0 && (
          <p className="text-slate-600">No results yet. Record a winner on the Tournaments page.</p>
        )}
        {played.map((m) => (
          <div key={m.id} className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-t border-lime-200">
            <div>
              <p>
                <span className={bold(m, m.player1_id)}>{m.player1_name}</span> vs{" "}
                <span className={bold(m, m.player2_id)}>{m.player2_name}</span>
              </p>
              <p className="text-[13px] text-slate-600">
                {tournamentName[m.tournament_id]}
                {m.round && `, ${m.round}`}
              </p>
            </div>
            <p className="font-semibold">{m.score}</p>
          </div>
        ))}
      </Card>
    </>
  );
}