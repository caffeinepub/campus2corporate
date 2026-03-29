import { Bell, GraduationCap, LogOut, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Nav() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(
    () => localStorage.getItem("c2c_role") || "Student",
  );
  const [notifCount, setNotifCount] = useState(0);
  const studentName = localStorage.getItem("c2c_student_name") || "";

  useEffect(() => {
    const sessions = JSON.parse(localStorage.getItem("c2c_sessions") || "[]");
    const opps = JSON.parse(localStorage.getItem("c2c_opportunities") || "[]");
    setNotifCount(sessions.length + opps.length);
  }); // eslint-disable-next-line

  const handleRoleChange = (r: string) => {
    setRole(r);
    localStorage.setItem("c2c_role", r);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("c2c_authenticated");
    window.location.reload();
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/journey", label: "Start Journey" },
    { to: "/skills", label: "Skills" },
    { to: "/companies", label: "Companies" },
    { to: "/campus", label: "Campus Hub" },
    { to: "/alerts", label: "Alerts" },
    { to: "/leaderboard", label: "Leaderboard" },
    { to: "/dashboard", label: "Dashboard" },
    ...(role === "Staff" || role === "Admin"
      ? [{ to: "/staff", label: "Staff Panel" }]
      : []),
    ...(role === "Admin" ? [{ to: "/admin", label: "Admin" }] : []),
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-lg bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent hidden sm:block">
            Campus2Corporate
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                isActive(l.to)
                  ? "bg-white/15 text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <Link
            to="/alerts"
            className="relative p-2 text-gray-400 hover:text-white"
          >
            <Bell className="w-5 h-5" />
            {notifCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-blue-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white">
                {notifCount > 9 ? "9+" : notifCount}
              </span>
            )}
          </Link>

          {/* Student name badge */}
          {studentName && (
            <span className="hidden md:block text-xs text-gray-400 bg-white/5 border border-white/10 px-2 py-1 rounded-lg truncate max-w-[100px]">
              {studentName}
            </span>
          )}

          {/* Role Switcher */}
          <select
            value={role}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="bg-white/10 border border-white/20 text-white text-sm rounded-lg px-2 py-1.5 cursor-pointer hidden sm:block"
          >
            <option value="Student" className="bg-gray-900">
              Student
            </option>
            <option value="Staff" className="bg-gray-900">
              Staff
            </option>
            <option value="Admin" className="bg-gray-900">
              Admin
            </option>
          </select>

          {/* Logout */}
          <button
            data-ocid="nav.button"
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:block">Logout</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-black/95 border-t border-white/10 px-4 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                isActive(l.to) ? "bg-white/15 text-white" : "text-gray-400"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 pt-2 border-t border-white/10">
            <p className="text-xs text-gray-500 mb-2">Role</p>
            {["Student", "Staff", "Admin"].map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => handleRoleChange(r)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm mb-1 ${
                  role === r
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:bg-white/10"
                }`}
              >
                {r}
              </button>
            ))}
            <button
              data-ocid="nav.button"
              type="button"
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 mt-1 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
