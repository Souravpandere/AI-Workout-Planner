import { NavLink, useNavigate } from "react-router-dom";
import { Home, Dumbbell, Sparkles, BarChart3, Bell, Users, LogOut, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/workouts", label: "Workouts", icon: Dumbbell },
  { to: "/planner", label: "AI Planner", icon: Sparkles },
  { to: "/progress", label: "Stats", icon: BarChart3 },
  { to: "/groups", label: "Friends", icon: Users },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-surface/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1600px] px-6 h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center shadow-glow">
            <Dumbbell size={20} className="text-bg" strokeWidth={2.5} />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-text-primary hidden sm:block">
            AI Workout Planner
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-bg-card border border-border rounded-full px-1.5 py-1.5">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-bg-elevated text-accent-cyan"
                    : "text-text-secondary hover:text-text-primary"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="relative h-10 w-10 rounded-xl bg-bg-card border border-border flex items-center justify-center text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-accent-cyan" />
          </button>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-bg-card border border-border hover:border-accent-cyan/40 transition-colors"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-accent-lilac to-accent-blue flex items-center justify-center text-xs font-bold text-bg">
                {user?.name?.[0]?.toUpperCase() || "U"}
              </div>
              <span className="text-sm font-semibold text-text-primary hidden sm:block">
                {user?.name?.split(" ")[0]}
              </span>
              <ChevronDown size={14} className="text-text-muted" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-bg-card shadow-card py-1.5 overflow-hidden">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/profile");
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-colors"
                >
                  Profile
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/settings");
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-colors"
                >
                  Settings
                </button>
                <div className="h-px bg-border my-1" />
                <button
                  onClick={() => {
                    logout();
                    navigate("/login");
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-bg-elevated flex items-center gap-2 transition-colors"
                >
                  <LogOut size={14} /> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="md:hidden flex items-center gap-1 overflow-x-auto px-4 pb-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                isActive ? "bg-bg-elevated text-accent-cyan" : "text-text-secondary"
              }`
            }
          >
            <Icon size={14} />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
