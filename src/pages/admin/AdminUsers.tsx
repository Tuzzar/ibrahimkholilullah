import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Trash2, Search, UserPlus, RefreshCw, X, KeyRound } from "lucide-react";

type Role = "admin" | "editor" | null;
type Row = {
  id: string;
  email: string;
  role: Role;
  created_at: string;
  last_sign_in_at: string | null;
  confirmed: boolean;
};

const fmt = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";

const call = async (payload: Record<string, unknown>) => {
  const { data, error } = await supabase.functions.invoke("admin-users", { body: payload });
  if (error) {
    const msg = (data as any)?.error ?? error.message;
    throw new Error(msg);
  }
  if ((data as any)?.error) throw new Error((data as any).error);
  return data as any;
};

const AdminUsers = () => {
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", role: "editor" as "admin" | "editor" });
  const [pwFor, setPwFor] = useState<Row | null>(null);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await call({ action: "list" });
      setRows(res.users as Row[]);
    } catch (e: any) {
      toast.error(e.message ?? "Could not load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? rows.filter((r) => r.email.toLowerCase().includes(s) || r.id.includes(s)) : rows;
  }, [rows, q]);

  const setRole = async (r: Row, role: string) => {
    setBusy(r.id);
    try {
      await call({ action: "set_role", user_id: r.id, role: role === "none" ? null : role });
      toast.success("Role updated");
      await load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (r: Row) => {
    if (!confirm(`Delete ${r.email}? This permanently removes the account.`)) return;
    setBusy(r.id);
    try {
      await call({ action: "delete_user", user_id: r.id });
      toast.success("User deleted");
      await load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const create = async () => {
    setBusy("new");
    try {
      await call({ action: "create_user", ...form });
      toast.success("User created");
      setOpen(false);
      setForm({ email: "", password: "", role: "editor" });
      await load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const savePassword = async () => {
    if (!pwFor) return;
    if (pw.length < 6) return toast.error("Password must be at least 6 characters");
    if (pw !== pw2) return toast.error("Passwords do not match");
    setBusy("pw");
    try {
      await call({ action: "set_password", user_id: pwFor.id, password: pw });
      toast.success(`Password updated for ${pwFor.email}`);
      setPwFor(null);
      setPw("");
      setPw2("");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="max-w-5xl">
      <p className="text-[10px] tracking-[3px] uppercase text-gold">Access</p>
      <div className="flex flex-wrap items-end justify-between gap-4 mt-2">
        <div>
          <h1 className="font-serif-display text-4xl font-light text-tx">Users &amp; Roles</h1>
          <p className="text-txm mt-2 text-sm">
            Every account on the site. Change access levels or remove people from here.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={load}
            className="px-4 py-3 border border-border text-[10px] tracking-[2px] uppercase text-txm hover:text-gold hover:border-[hsl(var(--gold))] transition-all flex items-center gap-2"
          >
            <RefreshCw size={12} /> Refresh
          </button>
          <button
            onClick={() => setOpen(true)}
            className="px-5 py-3 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all flex items-center gap-2"
          >
            <UserPlus size={12} /> Add User
          </button>
        </div>
      </div>

      <div className="mt-8 relative">
        <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-txf" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by email…"
          className="input w-full pl-11"
        />
      </div>

      <div className="mt-6 border border-border divide-y divide-border">
        <div className="hidden md:grid grid-cols-[1fr_130px_120px_120px_76px] gap-4 px-4 py-3 text-[9px] tracking-[2px] uppercase text-txf bg-white/[0.02]">
          <span>User</span>
          <span>Role</span>
          <span>Joined</span>
          <span>Last sign-in</span>
          <span className="text-right">Actions</span>
        </div>

        {loading ? (
          <p className="p-6 text-[10px] tracking-[3px] uppercase text-txm">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="p-6 text-[10px] tracking-[3px] uppercase text-txm">No users found</p>
        ) : (
          filtered.map((r) => (
            <div
              key={r.id}
              className={`grid md:grid-cols-[1fr_130px_120px_120px_76px] gap-3 md:gap-4 items-center px-4 py-4 ${
                busy === r.id ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-tx truncate">{r.email || "—"}</p>
                  {r.id === user?.id && (
                    <span className="text-[9px] tracking-[2px] uppercase text-gold border border-[hsl(var(--gold))] px-1.5 py-0.5">
                      You
                    </span>
                  )}
                  {!r.confirmed && (
                    <span className="text-[9px] tracking-[2px] uppercase text-txf border border-border px-1.5 py-0.5">
                      Unconfirmed
                    </span>
                  )}
                </div>
                <code className="text-[10px] text-txf block truncate">{r.id}</code>
              </div>

              <select
                value={r.role ?? "none"}
                onChange={(e) => setRole(r, e.target.value)}
                className={`input py-2 text-xs ${r.role === "admin" ? "text-gold" : "text-txm"}`}
              >
                <option value="admin" className="bg-background">admin</option>
                <option value="editor" className="bg-background">editor</option>
                <option value="none" className="bg-background">no role</option>
              </select>

              <span className="text-xs text-txm">{fmt(r.created_at)}</span>
              <span className="text-xs text-txm">{fmt(r.last_sign_in_at)}</span>

              <div className="flex items-center gap-4 justify-self-start md:justify-self-end">
                <button
                  onClick={() => {
                    setPwFor(r);
                    setPw("");
                    setPw2("");
                  }}
                  title="Change password"
                  className="text-txm hover:text-gold"
                >
                  <KeyRound size={14} />
                </button>
                <button
                  onClick={() => remove(r)}
                  disabled={r.id === user?.id}
                  title={r.id === user?.id ? "You can't delete yourself" : "Delete user"}
                  className="text-txm hover:text-red-400 disabled:opacity-30 disabled:hover:text-txm"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-6 overflow-y-auto"
          data-lenis-prevent
        >
          <div className="w-full max-w-md bg-background border border-border p-6 mt-16">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-2xl text-tx">Add User</h2>
              <button onClick={() => setOpen(false)} className="text-txm hover:text-gold">
                <X size={16} />
              </button>
            </div>
            <div className="mt-6 space-y-3">
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                type="email"
                className="input w-full"
              />
              <input
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Temporary password (min 6 chars)"
                type="text"
                className="input w-full"
              />
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value as "admin" | "editor" })}
                className="input w-full"
              >
                <option value="editor" className="bg-background">editor</option>
                <option value="admin" className="bg-background">admin</option>
              </select>
            </div>
            <button
              onClick={create}
              disabled={busy === "new"}
              className="mt-6 w-full px-5 py-3 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all disabled:opacity-50"
            >
              {busy === "new" ? "Creating…" : "Create User"}
            </button>
          </div>
        </div>
      )}

      {pwFor && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-6 overflow-y-auto"
          data-lenis-prevent
        >
          <div className="w-full max-w-md bg-background border border-border p-6 mt-16">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-2xl text-tx">Change Password</h2>
              <button onClick={() => setPwFor(null)} className="text-txm hover:text-gold">
                <X size={16} />
              </button>
            </div>
            <p className="mt-2 text-xs text-txm truncate">
              {pwFor.email} {pwFor.id === user?.id && "(your account)"}
            </p>
            <div className="mt-6 space-y-3">
              <input
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="New password (min 6 chars)"
                type="text"
                className="input w-full"
              />
              <input
                value={pw2}
                onChange={(e) => setPw2(e.target.value)}
                placeholder="Confirm new password"
                type="text"
                className="input w-full"
              />
            </div>
            <button
              onClick={savePassword}
              disabled={busy === "pw"}
              className="mt-6 w-full px-5 py-3 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all disabled:opacity-50"
            >
              {busy === "pw" ? "Saving…" : "Update Password"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
