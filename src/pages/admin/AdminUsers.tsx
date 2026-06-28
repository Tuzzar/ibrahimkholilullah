import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

type RoleRow = { id: string; user_id: string; role: "admin" | "editor"; created_at: string };

const AdminUsers = () => {
  const { user } = useAuth();
  const [rows, setRows] = useState<RoleRow[]>([]);
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState<"admin" | "editor">("editor");

  const load = async () => {
    const { data } = await supabase
      .from("user_roles")
      .select("*")
      .order("created_at", { ascending: false });
    setRows((data as RoleRow[]) ?? []);
  };
  useEffect(() => {
    load();
  }, []);

  const grant = async () => {
    if (!userId.trim()) return;
    const { error } = await supabase
      .from("user_roles")
      .insert({ user_id: userId.trim(), role });
    if (error) toast.error(error.message);
    else {
      toast.success("Role granted");
      setUserId("");
      load();
    }
  };

  const revoke = async (r: RoleRow) => {
    if (r.user_id === user?.id && r.role === "admin") {
      toast.error("You can't revoke your own admin role.");
      return;
    }
    if (!confirm("Revoke this role?")) return;
    await supabase.from("user_roles").delete().eq("id", r.id);
    load();
  };

  return (
    <div className="max-w-3xl">
      <p className="text-[10px] tracking-[3px] uppercase text-gold">Access</p>
      <h1 className="font-serif-display text-4xl font-light text-tx mt-2">Users & Roles</h1>
      <p className="text-txm mt-3 text-sm">
        New sign-ups have no role by default. Paste their user ID below to grant access.
        They can find their ID after signing in (or you can fetch it from the Cloud dashboard).
      </p>

      <div className="mt-8 border border-border p-4 flex flex-col md:flex-row gap-3">
        <input
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="User UUID"
          className="input flex-1"
        />
        <select value={role} onChange={(e) => setRole(e.target.value as any)} className="input md:w-40">
          <option value="admin" className="bg-background">admin</option>
          <option value="editor" className="bg-background">editor</option>
        </select>
        <button
          onClick={grant}
          className="px-5 py-3 border border-[hsl(var(--gold))] text-[10px] tracking-[2px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
        >
          Grant
        </button>
      </div>

      <div className="mt-8 divide-y divide-border border border-border">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-4 p-4">
            <span
              className={`text-[10px] tracking-[2px] uppercase px-2 py-1 border ${
                r.role === "admin" ? "border-[hsl(var(--gold))] text-gold" : "border-border text-txm"
              }`}
            >
              {r.role}
            </span>
            <code className="flex-1 text-xs text-txm truncate">{r.user_id}</code>
            {r.user_id === user?.id && (
              <span className="text-[10px] tracking-[2px] uppercase text-gold">You</span>
            )}
            <button onClick={() => revoke(r)} className="text-txm hover:text-red-400">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[10px] tracking-[2px] uppercase text-txf">
        Your user ID: <code className="text-gold normal-case tracking-normal">{user?.id}</code>
      </p>
    </div>
  );
};

export default AdminUsers;