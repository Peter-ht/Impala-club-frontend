import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 space-y-6 p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}