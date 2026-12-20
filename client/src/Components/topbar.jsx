
import { Search, Bell, ChevronDown } from "lucide-react";

function Topbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8">
      
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Overview
        </h2>
        <p className="text-sm text-gray-400">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      <div className="flex items-center gap-5">
        
        <div className="hidden md:flex items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 gap-2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none text-sm w-40"
          />
        </div>

        <button className="relative text-gray-500">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
            T
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Admin
            </p>
            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
          <ChevronDown size={16} className="text-gray-400" />
        </div>

      </div>
    </header>
  );
}

export default Topbar;
