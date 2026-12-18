import { useCallback, useEffect, useState } from "react";
import * as api from "../api/events";
import Button from "../components/ui/Button";
import Card from "../components/Card";
import { formatDateTime } from "../utils/format";

const input = "min-h-11 w-full rounded-xl border-[1.5px] border-black bg-white px-3.5 text-black";
const label = "flex flex-col gap-1 text-sm text-slate-600";
const empty = { title: "", starts_at: "", location: "", notes: "" };

export default function Schedule() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setEvents(await api.listEvents(true));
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

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const add = (e) => {
    e.preventDefault();
    run(async () => {
      await api.createEvent({ ...form, title: form.title.trim() });
      setForm(empty);
    });
  };
  const remove = (ev) => {
    if (window.confirm(`Delete "${ev.title}"?`)) run(() => api.deleteEvent(ev.id));
  };

  return (
    <>
      <h1 className="text-3xl font-bold">Schedule</h1>
      {error && <p className="rounded-md bg-black p-3 text-sm text-lime-300">{error}</p>}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <Card title="Add event">
          <form onSubmit={add} className="space-y-4">
            <label className={label}>
              Title
              <input name="title" value={form.title} onChange={change} className={input} required />
            </label>
            <label className={label}>
              Date and time
              <input name="starts_at" type="datetime-local" value={form.starts_at} onChange={change} className={input} required />
            </label>
            <label className={label}>
              Location
              <input name="location" value={form.location} onChange={change} className={input} />
            </label>
            <label className={label}>
              Notes
              <input name="notes" value={form.notes} onChange={change} className={input} />
            </label>
            <Button type="submit">Add event</Button>
          </form>
        </Card>

        <Card title="Upcoming events">
          {events.length === 0 && <p className="text-slate-600">Nothing scheduled.</p>}
          {events.map((ev) => (
            <div key={ev.id} className="flex min-h-14 items-center justify-between gap-3 border-t border-lime-200">
              <div>
                <p className="font-semibold">{ev.title}</p>
                <p className="text-[13px] text-slate-600">{formatDateTime(ev.starts_at)}</p>
                {ev.location && <p className="text-[13px] text-slate-600">{ev.location}</p>}
              </div>
              <Button size="sm" variant="line" onClick={() => remove(ev)}>Delete</Button>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}