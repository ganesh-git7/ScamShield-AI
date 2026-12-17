
import {
  ShieldCheck,
  LayoutDashboard,
  ScanSearch,
  Link2,
  History,
  BookOpen,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Message Analyzer", path: "/analyzer", icon: ScanSearch },
  { name: "URL Scanner", path: "/url-scanner", icon: Link2 },
  { name: "Scan History", path: "/history", icon: History },
  { name: "Safety Center", path: "/safety", icon: BookOpen },
];

function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0B1220] p-6 min-h-screen">

      <div className="flex items-center gap-3 mb-12">
        <div className="bg-cyan-400/10 p-2 rounded-xl">
          <ShieldCheck className="text-cyan-400" size={30} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">ScamShield</h1>
          <p className="text-xs text-slate-500">AI SECURITY PLATFORM</p>
        </div>
      </div>

      <p className="text-xs text-slate-500 font-semibold mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl text-sm transition ${
                  isActive
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto border border-slate-800 rounded-xl p-4">
        <ShieldCheck className="text-cyan-400 mb-3" size={22} />
        <p className="font-semibold text-sm text-white">Stay protected</p>
        <p className="text-xs text-slate-500 mt-2">
          Stay alert. Verify before you trust.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
