
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Ticket,
  Users,
  BarChart3,
  Settings,
  Headset,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Tickets", path: "/tickets", icon: Ticket },
  { name: "Team Members", path: "/team", icon: Users },
  { name: "Reports", path: "/reports", icon: BarChart3 },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#111827] text-white flex flex-col p-5">
      
      {/* Brand */}
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-violet-600 p-2 rounded-xl">
          <Headset size={23} />
        </div>
        <h1 className="text-xl font-bold tracking-wide">
          SupportDesk
        </h1>
      </div>

      {/* Navigation */}
      <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              <span className="text-sm font-medium">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="mt-auto flex flex-col gap-2">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white"
        >
          <Settings size={19} />
          <span className="text-sm">Settings</span>
        </NavLink>

        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white">
          <LogOut size={19} />
          <span className="text-sm">Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
