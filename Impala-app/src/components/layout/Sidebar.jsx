import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const NAV = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/members", label: "Members" },
  { to: "/renewals", label: "Renewals" },
  { to: "/tournaments", label: "Tournaments" },
  { to: "/scores", label: "Scores" },
  { to: "/schedule", label: "Schedule" },
  { to: "/scholarships", label: "Scholarships" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="flex shrink-0 flex-col gap-7 bg-black p-4 md:w-60 md:p-6">
      <div className="flex items-center gap-3 px-1.5">
        <div>
          <p className="text-[17px] font-bold text-white">Impala CasaVera</p>
          <p className="text-[13px] text-gray-400">Badminton Club</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {NAV.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-11 shrink-0 items-center rounded-xl px-3.5 text-[15px] ${
                isActive ? "bg-lime-300 font-semibold text-black" : "text-lime-50 hover:bg-white/10"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-white/15 pt-4 md:mt-auto">
        <p className="truncate px-1.5 text-[13px] text-gray-400">{user?.email}</p>
        <button
          onClick={logout}
          className="flex min-h-11 w-full cursor-pointer items-center rounded-xl px-3.5 text-[15px] text-lime-50 hover:bg-white/10"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}