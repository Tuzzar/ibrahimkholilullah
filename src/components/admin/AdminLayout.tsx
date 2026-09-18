import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { LayoutDashboard, FolderKanban, Mail, Phone, FileText, Users, LogOut, ExternalLink, BookOpen } from "lucide-react";

const items = [
  { to: "/admin", end: true, label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/contact", label: "Contact Info", icon: Phone },
  { to: "/admin/content", label: "Site Content", icon: FileText },
  { to: "/admin/blog", label: "Blog", icon: BookOpen },
  { to: "/admin/users", label: "Users", icon: Users },
];

const AdminLayout = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!user) navigate("/auth", { replace: true });
    else if (!isAdmin) navigate("/", { replace: true });
  }, [user, isAdmin, loading, navigate]);

  if (loading || !user || !isAdmin) {
    return (
      <div className="min-h-screen bg-background text-txm flex items-center justify-center font-body text-[10px] tracking-[3px] uppercase">
        Loading…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-tx font-body flex">
      <aside className="w-60 border-r border-border flex flex-col">
        <div className="px-6 py-6 border-b border-border flex items-center gap-3">
          <img src="/logo-white.png" alt="Logo" className="w-9 h-9 object-contain drop-shadow-[0_0_10px_hsl(var(--gold)/0.18)]" />
          <div>
            <p className="font-serif-display text-base text-tx leading-tight">Studio</p>
            <p className="text-[9px] tracking-[3px] uppercase text-gold mt-0.5">Admin Console</p>
          </div>
        </div>
        <nav className="flex-1 py-4">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-[11px] tracking-[2px] uppercase border-l-2 transition-colors ${
                  isActive
                    ? "border-[hsl(var(--gold))] text-gold bg-white/[0.02]"
                    : "border-transparent text-txm hover:text-tx hover:bg-white/[0.02]"
                }`
              }
            >
              <i.icon size={14} />
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-border p-4 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase text-txm hover:text-gold"
          >
            <ExternalLink size={12} /> View Site
          </a>
          <p className="text-[10px] text-txf truncate">{user.email}</p>
          <button
            onClick={async () => {
              await signOut();
              navigate("/auth");
            }}
            className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase text-txm hover:text-gold"
          >
            <LogOut size={12} /> Sign Out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 md:p-12 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;