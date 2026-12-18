import { useState } from "react";
import Bracket from "../components/tournaments/Bracket";
import Button from "../components/ui/Button";
import Card from "../components/Card";
import { useMembers } from "../hooks/useMembers";
import { useTournaments } from "../hooks/useTournaments";
import { formatDate } from "../utils/format";

const input = "min-h-11 w-full rounded-xl border-[1.5px] border-black bg-white px-3.5 text-black";
const label = "flex flex-col gap-1 text-sm text-slate-600";

function TournamentForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ name: "", starts_on: "", prize: "" });
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (await onSave({ ...form, name: form.name.trim() })) onCancel();
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-lime-200 bg-lime-50 p-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={label}>
          Name
          <input name="name" value={form.name} onChange={change} className={input} required />
        </label>
        <label className={label}>
          Date
          <input name="starts_on" type="date" value={form.starts_on} onChange={change} className={input} required />
        </label>
        <label className={label}>
          Prize
          <input name="prize" value={form.prize} onChange={change} className={input} />
        </label>
      </div>
      <div className="flex gap-2">
        <Button type="submit">Create tournament</Button>
        <Button type="button" variant="line" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}

function MatchForm({ tournamentId, members, onSave, onCancel }) {
  const [form, setForm] = useState({ round: "", player1_id: "", player2_id: "" });
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const ok = await onSave({
      tournament_id: tournamentId,
      round: form.round.trim(),
      player1_id: Number(form.player1_id),
      player2_id: Number(form.player2_id),
    });
    if (ok) onCancel();
  };

  const player = (name, text) => (
    <label className={label}>
      {text}
      <select name={name} value={form[name]} onChange={change} className={input} required>
        <option value="">Choose a member</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>{m.name}</option>
        ))}
      </select>
    </label>
  );

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl bg-white p-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={label}>
          Round
          <input name="round" value={form.round} onChange={change} placeholder="Semi-final" className={input} />
        </label>
        {player("player1_id", "Player 1")}
        {player("player2_id", "Player 2")}
      </div>
      <div className="flex gap-2">
        <Button type="submit">Add match</Button>
        <Button type="button" variant="line" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}

export default function Tournaments() {
  const { tournaments, matches, loading, error, addTournament, updateTournament, removeTournament, addMatch, recordResult, removeMatch } =
    useTournaments();
  const { members } = useMembers();
  const [creating, setCreating] = useState(false);
  const [addingTo, setAddingTo] = useState(null);

  const confirmDelete = (t) => {
    if (window.confirm(`Delete ${t.name} and all its matches?`)) removeTournament(t.id);
  };
  const confirmRemoveMatch = (id) => {
    if (window.confirm("Delete this match?")) removeMatch(id);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Tournaments</h1>
        <Button onClick={() => setCreating(true)}>New tournament</Button>
      </div>

      {error && <p className="rounded-md bg-black p-3 text-sm text-lime-300">{error}</p>}
      {creating && <TournamentForm onSave={addTournament} onCancel={() => setCreating(false)} />}
      {loading && <p className="text-slate-600">Loading…</p>}
      {!loading && tournaments.length === 0 && <p className="text-slate-600">No tournaments yet.</p>}

      {tournaments.map((t) => (
        <Card
          key={t.id}
          title={t.name}
          action={
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Status"
                value={t.status}
                onChange={(e) => updateTournament(t.id, { status: e.target.value })}
                className={`${input} w-auto`}
              >
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="finished">Finished</option>
              </select>
              <Button variant="dark" onClick={() => confirmDelete(t)}>Delete</Button>
            </div>
          }
        >
          <div className="text-sm text-slate-600">
            <p>{formatDate(t.starts_on)}</p>
            {t.prize && <p>Prize: {t.prize}</p>}
          </div>
          <Bracket
            matches={matches.filter((m) => m.tournament_id === t.id).reverse()}
            onResult={recordResult}
            onDelete={confirmRemoveMatch}
          />
          {addingTo === t.id ? (
            <MatchForm tournamentId={t.id} members={members} onSave={addMatch} onCancel={() => setAddingTo(null)} />
          ) : (
            <Button variant="line" onClick={() => setAddingTo(t.id)}>Add match</Button>
          )}
        </Card>
      ))}
    </>
  );
}