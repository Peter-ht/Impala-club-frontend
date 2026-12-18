import { useCallback, useEffect, useState } from "react";
import * as scores from "../api/scores";
import * as api from "../api/tournament";

export function useTournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    try {
      const [t, m] = await Promise.all([api.listTournaments(), scores.listMatches()]);
      setTournaments(t);
      setMatches(m);
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const run = async (action) => {
    try {
      await action();
      await reload();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  return {
    tournaments,
    matches,
    loading,
    error,
    addTournament: (data) => run(() => api.createTournament(data)),
    updateTournament: (id, data) => run(() => api.updateTournament(id, data)),
    removeTournament: (id) => run(() => api.deleteTournament(id)),
    addMatch: (data) => run(() => scores.createMatch(data)),
    recordResult: (id, data) => run(() => scores.updateMatch(id, data)),
    removeMatch: (id) => run(() => scores.deleteMatch(id)),
  };
}