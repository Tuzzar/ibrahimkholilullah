import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Trash2, Mail, MailOpen } from "lucide-react";

type Msg = {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
};

const AdminMessages = () => {
  const [items, setItems] = useState<Msg[]>([]);
  const [open, setOpen] = useState<Msg | null>(null);

  const load = async () => {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setItems((data as Msg[]) ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRead = async (m: Msg) => {
    await supabase.from("contact_messages").update({ read: !m.read }).eq("id", m.id);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    await supabase.from("contact_messages").delete().eq("id", id);
    setOpen(null);
    load();
  };

  return (
    <div className="max-w-4xl">
      <p className="text-[10px] tracking-[3px] uppercase text-gold">Inbox</p>
      <h1 className="font-serif-display text-4xl font-light text-tx mt-2">Messages</h1>

      <div className="mt-10 divide-y divide-border border border-border">
        {items.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setOpen(m);
              if (!m.read) toggleRead(m);
            }}
            className={`w-full text-left flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors ${
              m.read ? "" : "border-l-2 border-[hsl(var(--gold))]"
            }`}
          >
            {m.read ? <MailOpen size={14} className="text-txm" /> : <Mail size={14} className="text-gold" />}
            <div className="flex-1 min-w-0">
              <p className={`truncate ${m.read ? "text-txm" : "text-tx"}`}>{m.name}</p>
              <p className="text-[10px] tracking-[2px] uppercase text-txf truncate">{m.email}</p>
            </div>
            <p className="text-[10px] tracking-[2px] uppercase text-txf">
              {new Date(m.created_at).toLocaleDateString()}
            </p>
          </button>
        ))}
        {items.length === 0 && <p className="p-6 text-txm">No messages yet.</p>}
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
          onClick={() => setOpen(null)}
        >
          <div
            className="bg-background border border-border max-w-lg w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[10px] tracking-[2px] uppercase text-gold">From</p>
            <h2 className="font-serif-display text-2xl text-tx mt-1">{open.name}</h2>
            <p className="text-txm text-sm mt-1">{open.email}</p>
            <p className="text-[10px] tracking-[2px] uppercase text-txf mt-1">
              {new Date(open.created_at).toLocaleString()}
            </p>
            <div className="mt-6 p-4 border border-border text-tx whitespace-pre-wrap leading-relaxed">
              {open.message}
            </div>
            <div className="flex gap-3 mt-6">
              {open.email.includes("@") ? (
                <a
                  href={`mailto:${open.email}`}
                  className="flex-1 text-center py-3 border border-[hsl(var(--gold))] text-[11px] tracking-[3px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
                >
                  Reply Email
                </a>
              ) : (
                <a
                  href={`https://wa.me/${open.email.replace(/[^0-9]/g, "").replace(/^0/, "880")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 border border-[hsl(var(--gold))] text-[11px] tracking-[3px] uppercase text-gold hover:bg-gold hover:text-background transition-all"
                >
                  Reply on WhatsApp
                </a>
              )}
              <button
                onClick={() => remove(open.id)}
                className="px-4 py-3 border border-border text-txm hover:text-red-400"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;