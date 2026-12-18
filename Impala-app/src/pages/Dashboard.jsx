import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import { useMembers } from "../hooks/useMembers";
import { formatDate } from "../utils/format";

export default function Dashboard() {
  const { members, loading, renew } = useMembers();
  const due = members.filter((m) => m.status === "due_soon");

  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="flex flex-col gap-3 rounded-2xl bg-black p-5 text-white shadow-[0_0_48px_rgba(190,242,100,0.28)]">
          <h2 className="text-3xl font-bold">{loading ? "…" : `${members.length} members`}</h2>
          <p className="text-gray-300">{due.length} renewal(s) due soon.</p>
          <div>
            <Link to="/members" className="inline-flex min-h-11 items-center rounded-full bg-lime-300 px-5 font-semibold text-black">
              Manage members
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-lime-200 bg-lime-50 p-5">
          <h2 className="mb-2 text-xl font-bold">Renewals due</h2>
          {due.length === 0 && <p className="py-4 text-slate-600">No renewals are due right now.</p>}
          {due.map((m) => (
            <div key={m.id} className="flex min-h-14 items-center justify-between gap-3 border-t border-lime-200">
              <div>
                <p>{m.name}</p>
                <p className="text-[13px] text-slate-600">Due {formatDate(m.expires_on)}</p>
              </div>
              <Button variant="line" onClick={() => renew(m.id)}>Renew</Button>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}