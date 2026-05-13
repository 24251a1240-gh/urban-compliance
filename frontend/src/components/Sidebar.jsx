// Import Link for navigation
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  LayoutDashboard,
  LogOut,
  Building2,
  Shield,
  User,
} from "lucide-react";

function Sidebar() {

  const navigate = useNavigate();

  const location = useLocation();

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const role =
    (user.role || "citizen").toLowerCase();

  // ROLE CONFIG
  const roleConfig = {

    citizen: {
      label: "Citizen Portal",
      path: "/citizen",
      icon: User,
      color: "from-blue-500 to-cyan-500",
    },

    builder: {
      label: "Builder Portal",
      path: "/builder",
      icon: Building2,
      color: "from-indigo-500 to-purple-500",
    },

    government: {
      label: "Gov Console",
      path: "/government",
      icon: Shield,
      color: "from-violet-500 to-fuchsia-500",
    },

  };

  const cfg =
    roleConfig[role] || roleConfig.citizen;

  const Icon = cfg.icon;

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <aside className="fixed left-0 top-0 h-screen w-64 bg-white/70 backdrop-blur-xl border-r border-slate-200 flex flex-col z-40 shadow-xl">

      {/* LOGO */}
      <div className="p-6 border-b border-slate-200">

        <Link
          to="/home"
          className="flex items-center gap-3"
        >

          <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">

            <Shield className="h-6 w-6 text-white" />

          </div>

          <div>

            <h1 className="font-black text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">

              CivicAI

            </h1>

            <p className="text-[11px] text-slate-500 uppercase tracking-widest">

              Urban Compliance

            </p>

          </div>

        </Link>

      </div>

      {/* USER */}
      <div className="p-5 border-b border-slate-200">

        <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-100">

          <div
            className={`h-12 w-12 rounded-full bg-gradient-to-br ${cfg.color} flex items-center justify-center text-white font-bold text-lg`}
          >

            {(user.name || "U")[0].toUpperCase()}

          </div>

          <div className="min-w-0 flex-1">

            <p className="text-sm text-slate-500">
              Welcome back,
            </p>

            <p className="font-bold text-lg truncate text-slate-800">

              {user.name || "Guest"}

            </p>

          </div>

        </div>

      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 p-5 space-y-3">

        <Link
          to={cfg.path}
          className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-lg font-semibold transition-all ${
            location.pathname === cfg.path
              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >

          <LayoutDashboard size={22} />

          Dashboard

        </Link>

        <div className="flex items-center gap-3 px-5 py-4 rounded-2xl text-lg text-slate-500">

          <Icon size={22} />

          {cfg.label}

        </div>

      </nav>

      {/* LOGOUT */}
      <div className="p-5 border-t border-slate-200">

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-red-500 hover:bg-red-600 text-white text-lg font-bold transition-all shadow-lg"
        >

          <LogOut size={22} />

          Logout

        </button>

      </div>

    </aside>

  );

}

export default Sidebar;