import Button from "../ui/Button";

export default function DraftList({ candidates, nominatedIds, canNominate, onNominate }) {
  if (candidates.length === 0) {
    return <p className="text-slate-600">Record some match results and the ranking will appear here.</p>;
  }
  return candidates.map((c, i) => (
    <div key={c.member_id} className="flex min-h-14 items-center justify-between gap-3 border-t border-lime-200">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-lime-300 font-semibold">
          {i + 1}
        </span>
        <div>
          <p className="font-semibold">{c.name}</p>
          <p className="text-[13px] text-slate-600">
            {c.wins} won from {c.played} played
          </p>
        </div>
      </div>
      <Button
        size="sm"
        variant="line"
        disabled={!canNominate || nominatedIds.has(c.member_id)}
        onClick={() => onNominate(c.member_id)}
      >
        {nominatedIds.has(c.member_id) ? "Nominated" : "Nominate"}
      </Button>
    </div>
  ));
}