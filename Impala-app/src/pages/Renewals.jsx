import Button from "../components/ui/Button";
import Card from "../components/Card";
import { useMembers } from "../hooks/useMembers";
import { formatDate } from "../utils/format";

export default function Renewals() {
  const { members, loading, error, renew, purgeInactive } = useMembers();
  const due = members.filter((m) => m.status === "due_soon");
  const inactive = members.filter((m) => m.status === "inactive");

  const list = (items, empty) =>
    loading ? (
      <p className="text-slate-600">Loading…</p>
    ) : items.length === 0 ? (
      <p className="text-slate-600">{empty}</p>
    ) : (
      items.map((m) => (
        <div key={m.id} className="flex min-h-14 items-center justify-between gap-3 border-t border-lime-200">
          <div>
            <p>{m.name}</p>
            <p className="text-[13px] text-slate-600">Expires {formatDate(m.expires_on)}</p>
          </div>
          <Button variant="line" onClick={() => renew(m.id)}>Renew</Button>
        </div>
      ))
    );

  const confirmPurge = () => {
    if (window.confirm(`Remove ${inactive.length} inactive member(s)?`)) purgeInactive();
  };

  return (
    <>
      <h1 className="text-3xl font-bold">Renewals</h1>
      {error && <p className="rounded-md bg-black p-3 text-sm text-lime-300">{error}</p>}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Due soon">{list(due, "No renewals are due right now.")}</Card>
        <Card
          title="Inactive"
          action={inactive.length > 0 && <Button variant="dark" onClick={confirmPurge}>Remove all</Button>}
        >
          {list(inactive, "No inactive members.")}
        </Card>
      </div>
    </>
  );
}