import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Mail,
  Phone,
  FileText,
  Users,
  LogOut,
  ExternalLink,
  BookOpen,
  Menu,
  X,
  BarChart3,
  Layers,
  ScrollText,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const groups = [
  {
    title: "Overview",
    items: [
      { to: "/admin", end: true, label: "Dashboard", icon: LayoutDashboard },
      { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Content",
    items: [
      { to: "/admin/content", label: "Homepage", icon: FileText },
      { to: "/admin/services", label: "Services", icon: Layers },
      { to: "/admin/projects", label: "Projects", icon: FolderKanban },
      { to: "/admin/case-studies", label: "Case Studies", icon: ScrollText },
      { to: "/admin/blog", label: "Blog", icon: BookOpen },
      { to: "/admin/contact", label: "Contact", icon: Phone },
    ],
  },
  {
    title: "Inbox",
    items: [{ to: "/admin/messages", label: "Messages", icon: Mail, badge: "unread" as const }],
  },
  {
    title: "Settings",
    items: [{ to: "/admin/users", label: "Users & Roles", icon: Users }],
  },
];

const AdminLayout = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [drawer, setDrawer] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (loading) return;
    if (!user) navigate("/auth", { replace: true });
    else if (!isAdmin) navigate("/", { replace: true });
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => setDrawer(false), [pathname]);

  // Unread badge — refreshed on every page change so it stays current after reading messages.
  useEffect(() => {
    if (!isAdmin) return;
    supabase
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("read", false)
      .then(({ count }) => setUnread(count ?? 0));
  }, [isAdmin, pathname]);

  if (loading || !user || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 font-body">
        <img src="/logo-white.png" alt="" className="w-10 h-10 object-contain animate-pulse" />
        <p className="text-[11px] tracking-[3px] uppercase text-txm">Loading console…</p>
      </div>
    );
  }

  const initial = (user.email ?? "?").charAt(0).toUpperCase();

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-6 flex items-center gap-3">
        <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[hsl(var(--gold)/0.25)] to-transparent border border-white/10 flex items-center justify-center">
          <img src="/logo-white.png" alt="" className="w-7 h-7 object-contain" />
        </div>
        <div className="min-w-0">
          <p className="font-serif-display text-xl text-tx leading-none">Studio</p>
          <p className="text-[10px] tracking-[3px] uppercase text-gold mt-1">Admin Console</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-6" data-lenis-prevent>
        {groups.map((g) => (
          <div key={g.title}>
            <p className="px-3 mb-2 text-[10px] tracking-[3px] uppercase text-txf/70">{g.title}</p>
            <ul className="space-y-1 list-none">
              {g.items.map((i) => (
                <li key={i.to}>
                  <NavLink
                    to={i.to}
                    end={"end" in i ? i.end : undefined}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 px-3 h-11 rounded-xl text-[13px] transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[hsl(var(--gold)/0.16)] to-[hsl(var(--gold)/0.02)] text-tx border border-[hsl(var(--gold)/0.25)]"
                          : "text-txm hover:text-tx hover:bg-white/[0.04] border border-transparent"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            isActive ? "bg-[hsl(var(--gold))] text-[hsl(var(--background))]" : "bg-white/[0.04] group-hover:text-gold"
                          }`}
                        >
                          <i.icon size={15} />
                        </span>
                        <span className="flex-1">{i.label}</span>
                        {"badge" in i && unread > 0 && (
                          <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11px] font-semibold flex items-center justify-center">
                            {unread}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3 space-y-2">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 px-4 h-11 rounded-xl border border-white/10 text-[12px] text-txm hover:text-gold hover:border-[hsl(var(--gold)/0.5)] transition-colors"
        >
          View live site <ExternalLink size={14} />
        </a>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <div className="w-9 h-9 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] font-semibold flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] text-tx truncate">{user.email}</p>
            <p className="text-[10px] tracking-[2px] uppercase text-gold">Admin</p>
          </div>
          <button
            onClick={async () => {
              await signOut();
              navigate("/auth");
            }}
            title="Sign out"
            aria-label="Sign out"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-txm hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-shell min-h-screen bg-background text-tx font-body">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 40% at 85% 0%, hsl(var(--gold) / 0.07), transparent 60%), radial-gradient(40% 30% at 0% 100%, hsl(var(--gold) / 0.04), transparent 60%)",
        }}
      />

      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[264px] z-30 border-r border-white/[0.06] bg-[hsl(0_0%_5%/0.85)] backdrop-blur-xl">
        {sidebar}
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-16 border-b border-white/[0.06] bg-[hsl(var(--background)/0.85)] backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <img src="/logo-white.png" alt="" className="w-8 h-8 object-contain" />
          <span className="font-serif-display text-lg">Studio</span>
        </div>
        <button onClick={() => setDrawer(true)} aria-label="Open menu" className="relative w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center cursor-pointer">
          <Menu size={18} />
          {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[hsl(var(--gold))]" />}
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity ${drawer ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setDrawer(false)}
      />
      <aside
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-[86%] max-w-[300px] border-r border-white/[0.08] bg-[hsl(0_0%_5%)] transition-transform duration-300 ${
          drawer ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute top-5 right-4 w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center cursor-pointer">
          <X size={16} />
        </button>
        {sidebar}
      </aside>

      <main className="relative z-10 lg:pl-[264px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-8 md:py-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
