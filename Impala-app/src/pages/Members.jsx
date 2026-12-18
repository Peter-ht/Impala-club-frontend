import { useState } from "react";
import MemberForm from "../components/members/MemberForm";
import MemberTable from "../components/members/MemberTable";
import Button from "../components/ui/Button";
import { useMembers } from "../hooks/useMembers";

export default function Members() {
  const { members, loading, error, add, update, renew, remove, purgeInactive } = useMembers();
  const [editing, setEditing] = useState(null); // null = closed, {} = new member, member = edit
  const [query, setQuery] = useState("");

  const shown = members.filter((m) =>
    `${m.name} ${m.phone} ${m.email}`.toLowerCase().includes(query.toLowerCase())
  );
  const inactiveCount = members.filter((m) => m.status === "inactive").length;

  const save = async (data) => {
    const ok = editing.id ? await update(editing.id, data) : await add(data);
    if (ok) setEditing(null);
    return ok;
  };

  const confirmRemove = (m) => {
    if (window.confirm(`Remove ${m.name}?`)) remove(m.id);
  };

  const confirmPurge = () => {
    if (window.confirm(`Remove ${inactiveCount} inactive member(s)?`)) purgeInactive();
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Members</h1>
          <p className="text-sm text-slate-600">{members.length} registered</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {inactiveCount > 0 && (
            <Button variant="dark" onClick={confirmPurge}>Remove {inactiveCount} inactive</Button>
          )}
          <Button onClick={() => setEditing({})}>Add member</Button>
        </div>
      </div>

      {error && <p className="rounded-md bg-black p-3 text-sm text-lime-300">{error}</p>}

      {editing && (
        <MemberForm
          key={editing.id ?? "new"}
          member={editing.id ? editing : null}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}

      <div className="overflow-hidden rounded-2xl border border-lime-200 bg-lime-50">
        <div className="p-4">
          <label className="flex flex-col gap-1 text-[13px] text-slate-600">
            Search members
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name, phone or email"
              className="min-h-11 w-full max-w-72 rounded-xl border-[1.5px] border-black bg-white px-3.5 text-[15px] text-black"
            />
          </label>
        </div>
        {loading ? (
          <p className="bg-white py-10 text-center text-slate-600">Loading…</p>
        ) : (
          <MemberTable members={shown} onEdit={setEditing} onRenew={renew} onRemove={confirmRemove} />
        )}
      </div>
    </>
  );
}