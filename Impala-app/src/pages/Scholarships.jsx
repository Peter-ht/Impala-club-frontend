import { useCallback, useEffect, useState } from "react";
import * as api from "../api/scholarships";
import DraftList from "../components/scholarships/DraftList";
import Button from "../components/ui/Button";
import Card from "../components/Card";

const input = "min-h-11 w-full rounded-xl border-[1.5px] border-black bg-white px-3.5 text-black";

export default function Scholarships() {
  const [candidates, setCandidates] = useState([]);
  const [nominations, setNominations] = useState([]);
  const [club, setClub] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const [c, n] = await Promise.all([api.listCandidates(), api.listScholarships()]);
      setCandidates(c);
      setNominations(n);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action) => {
    try {
      await action();
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const nominatedIds = new Set(nominations.map((n) => n.member_id));

  return (
    <>
      <h1 className="text-3xl font-bold">Scholarships</h1>
      {error && <p className="rounded-md bg-black p-3 text-sm text-lime-300">{error}</p>}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Draft: best players">
          <label className="flex flex-col gap-1 text-sm text-slate-600">
            Club to put players forward to
            <input value={club} onChange={(e) => setClub(e.target.value)} className={input} />
          </label>
          <DraftList
            candidates={candidates}
            nominatedIds={nominatedIds}
            canNominate={club.trim() !== ""}
            onNominate={(member_id) => run(() => api.nominate({ member_id, club: club.trim() }))}
          />
        </Card>

        <Card title="Nominations">
          {nominations.length === 0 && <p className="text-slate-600">No one has been nominated yet.</p>}
          {nominations.map((n) => (
            <div key={n.id} className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-t border-lime-200">
              <div>
                <p className="font-semibold">{n.member_name}</p>
                <p className="text-[13px] text-slate-600">{n.club}</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label={`Status for ${n.member_name}`}
                  value={n.status}
                  onChange={(e) => run(() => api.updateScholarship(n.id, { status: e.target.value }))}
                  className={`${input} w-auto`}
                >
                  <option value="nominated">Nominated</option>
                  <option value="approved">Approved</option>
                  <option value="declined">Declined</option>
                </select>
                <Button size="sm" variant="line" onClick={() => run(() => api.deleteScholarship(n.id))}>
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}