import { useState } from "react";
import Button from "../ui/Button";

const input = "min-h-11 w-full rounded-xl border-[1.5px] border-black bg-white px-3.5 text-black";
const label = "flex flex-col gap-1 text-sm text-slate-600";

export default function MemberForm({ member, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: member?.name ?? "",
    phone: member?.phone ?? "",
    email: member?.email ?? "",
    plan: member?.plan ?? "monthly",
  });
  const [error, setError] = useState("");

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Enter the member's name.");
    const ok = await onSave({ ...form, name: form.name.trim() });
    if (!ok) setError("Could not save. Check the details and try again.");
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-lime-200 bg-lime-50 p-5">
      <h2 className="text-xl font-bold">{member ? "Edit member" : "Add member"}</h2>
      {error && <p className="rounded-md bg-black p-2 text-sm text-lime-300">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" value={form.name} onChange={change} className={input} />
        </label>
        <label className={label}>
          Phone
          <input name="phone" value={form.phone} onChange={change} className={input} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" value={form.email} onChange={change} className={input} />
        </label>
        <label className={label}>
          Plan
          <select name="plan" value={form.plan} onChange={change} className={input}>
            <option value="monthly">Monthly</option>
            <option value="annual">Annual</option>
          </select>
        </label>
      </div>
      <div className="flex gap-2">
        <Button type="submit">Save member</Button>
        <Button type="button" variant="line" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}