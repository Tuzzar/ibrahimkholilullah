import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Trash2, Mail, MailOpen } from "lucide-react";
import { PageHeader, btn } from "@/components/admin/ui";
import { ESTIMATOR_TAG } from "@/lib/leads";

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
    const { error } = await supabase.from("contact_messages").update({ read: !m.read }).eq("id", m.id);
    if (error) toast.error(error.message);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    const { data, error } = await supabase.from("contact_messages").delete().eq("id", id).select("id");
    if (error) return toast.error(error.message);
    if (!data?.length) return toast.error("Not deleted — your account may not have permission.");
    toast.success("Deleted");
    setOpen(null);
    load();
  };

  return (
    <div className="max-w-4xl">
      <PageHeader
        eyebrow="Inbox"
        title="Messages"
        description={`${items.filter((m) => !m.read).length} unread · ${items.length} total — from the Hire Me form.`}
      />

      <div className="mt-2 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden">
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
              <p className={`truncate flex items-center gap-2 ${m.read ? "text-txm" : "text-tx"}`}>
                {m.name}
                {m.message.startsWith(ESTIMATOR_TAG) && (
                  <span className="text-[10px] tracking-[1.5px] uppercase px-2 py-0.5 rounded-full bg-[hsl(var(--gold)/0.15)] text-gold">Estimator</span>
                )}
              </p>
              <p className="text-[11px] tracking-[2px] uppercase text-txf truncate">{m.email}</p>
            </div>
            <p className="text-[11px] tracking-[2px] uppercase text-txf">
              {new Date(m.created_at).toLocaleDateString()}
            </p>
          </button>
        ))}
        {items.length === 0 && <p className="p-6 text-txm">No messages yet.</p>}
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setOpen(null)}
        >
          <div
            data-lenis-prevent
            className="bg-[hsl(0_0%_7%)] border border-white/10 rounded-2xl shadow-2xl max-w-lg w-full max-h-[85dvh] overflow-y-auto overscroll-contain p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[11px] tracking-[2px] uppercase text-gold">From</p>
            <h2 className="font-serif-display text-2xl text-tx mt-1">{open.name}</h2>
            <p className="text-txm text-sm mt-1">{open.email}</p>
            <p className="text-[11px] tracking-[2px] uppercase text-txf mt-1">
              {new Date(open.created_at).toLocaleString()}
            </p>
            <div className="mt-6 p-4 border border-border text-tx whitespace-pre-wrap leading-relaxed">
              {open.message}
            </div>
            <div className="flex gap-3 mt-6">
              {open.email.includes("@") ? (
                <a
                  href={`mailto:${open.email}`}
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11px] tracking-[2px] uppercase font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Reply Email
                </a>
              ) : open.email.replace(/[^0-9]/g, "").length >= 6 ? (
                <a
                  href={`https://wa.me/${open.email.replace(/[^0-9]/g, "").replace(/^0/, "880")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--background))] text-[11px] tracking-[2px] uppercase font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Reply on WhatsApp
                </a>
              ) : (
                <p className="flex-1 text-[13px] text-txf self-center">Sent on WhatsApp — check your WhatsApp chats to reply.</p>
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