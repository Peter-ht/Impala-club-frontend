import { formatDate } from "../../utils/format";
import Button from "../ui/Button";
import Pill from "../ui/Pill";

export default function MemberTable({ members, onEdit, onRenew, onRemove }) {
  if (members.length === 0) {
    return <p className="bg-white py-10 text-center text-slate-600">No members found.</p>;
  }

  return (
    <div className="overflow-x-auto bg-white">
      <table className="w-full min-w-[720px] border-collapse text-[15px]">
        <thead>
          <tr className="bg-black text-left text-white">
            {["Member", "Plan", "Expires", "Status", "Actions"].map((h) => (
              <th key={h} className="px-4 py-3.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-t border-lime-200">
              <td className="px-4 py-2.5">
                <p className="font-semibold">{m.name}</p>
                <p className="text-[13px] text-slate-600">{m.phone || m.email}</p>
              </td>
              <td className="px-4 capitalize">{m.plan}</td>
              <td className="px-4">{formatDate(m.expires_on)}</td>
              <td className="px-4">
                <Pill status={m.status} />
              </td>
              <td className="px-4 py-2.5">
                <div className="flex gap-2">
                  <Button variant="line" size="sm" onClick={() => onEdit(m)}>Edit</Button>
                  <Button size="sm" onClick={() => onRenew(m.id)}>Renew</Button>
                  <Button variant="dark" size="sm" onClick={() => onRemove(m)}>Remove</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}