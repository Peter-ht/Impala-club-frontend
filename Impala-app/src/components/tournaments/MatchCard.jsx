import { useState } from "react";
import Button from "../ui/Button";

const row = "flex min-h-12 items-center justify-between gap-3 px-4";

export default function MatchCard({ match, onResult, onDelete }) {
  const [score, setScore] = useState(match.score);
  const done = match.winner_id !== null;

  const side = (id, name) => {
    const won = match.winner_id === id;
    return (
      <div className={`${row} ${won ? "bg-lime-300 font-semibold" : "bg-white"}`}>
        <span>{name}</span>
        {won && <span className="text-sm">Winner</span>}
        {!done && (
          <Button size="sm" variant="line" onClick={() => onResult(match.id, { score, winner_id: id })}>
            Won
          </Button>
        )}
      </div>
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border-[1.5px] border-black">
      <div className="flex items-center justify-between bg-black px-4 text-[13px] font-semibold text-lime-300">
        <span>{match.round || "Match"}</span>
        <button onClick={() => onDelete(match.id)} className="min-h-11 cursor-pointer text-white">
          Delete
        </button>
      </div>
      {side(match.player1_id, match.player1_name)}
      {side(match.player2_id, match.player2_name)}
      <div className={`${row} border-t border-lime-200 bg-white text-sm`}>
        {done ? (
          <span>{match.score || "No score entered"}</span>
        ) : (
          <input
            aria-label="Score"
            placeholder="Score, e.g. 21-17, 21-19"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="min-h-11 w-full rounded-lg border border-lime-200 px-3"
          />
        )}
      </div>
    </div>
  );
}