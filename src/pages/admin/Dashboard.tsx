import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const [stats, setStats] = useState({ projects: 0, messages: 0, unread: 0, contacts: 0 });

  useEffect(() => {
    (async () => {
      const [p, m, u, c] = await Promise.all([
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("read", false),
        supabase.from("contact_info").select("id", { count: "exact", head: true }),
      ]);
      setStats({
        projects: p.count ?? 0,
        messages: m.count ?? 0,
        unread: u.count ?? 0,
        contacts: c.count ?? 0,
      });
    })();
  }, []);

  const cards = [
    { label: "Projects", value: stats.projects, to: "/admin/projects" },
    { label: "Messages", value: stats.messages, to: "/admin/messages" },
    { label: "Unread", value: stats.unread, to: "/admin/messages" },
    { label: "Contact Rows", value: stats.contacts, to: "/admin/contact" },
  ];

  return (
    <div className="max-w-5xl">
      <p className="text-[10px] tracking-[3px] uppercase text-gold">Overview</p>
      <h1 className="font-serif-display text-4xl md:text-5xl font-light text-tx mt-3">Welcome back</h1>
      <p className="text-txm mt-3">Manage every part of your site from one place.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="border border-border p-6 hover:border-[hsl(var(--gold))] transition-colors group"
          >
            <p className="text-[10px] tracking-[2px] uppercase text-txm">{c.label}</p>
            <p className="font-serif-display text-4xl text-tx mt-3 group-hover:text-gold transition-colors">
              {c.value}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;