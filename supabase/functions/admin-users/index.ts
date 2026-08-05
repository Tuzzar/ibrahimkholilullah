import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);

    const anonClient = createClient(SUPABASE_URL, ANON, {
      global: { headers: { Authorization: authHeader } },
    });
    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await anonClient.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) return json({ error: "Unauthorized" }, 401);
    const callerId = claimsData.claims.sub as string;

    const admin = createClient(SUPABASE_URL, SERVICE, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: isAdmin } = await admin.rpc("has_role", { _user_id: callerId, _role: "admin" });
    if (!isAdmin) return json({ error: "Forbidden" }, 403);

    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const action = String(body?.action ?? "list");

    const loadRoles = async () => {
      const { data } = await admin.from("user_roles").select("user_id, role");
      return data ?? [];
    };

    const countAdmins = async () => {
      const { count } = await admin
        .from("user_roles")
        .select("id", { count: "exact", head: true })
        .eq("role", "admin");
      return count ?? 0;
    };

    if (action === "list") {
      const { data: list, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
      if (error) return json({ error: error.message }, 400);
      const roles = await loadRoles();
      const users = list.users.map((u) => ({
        id: u.id,
        email: u.email ?? "",
        role: roles.find((r) => r.user_id === u.id)?.role ?? null,
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at ?? null,
        confirmed: !!(u.email_confirmed_at ?? u.confirmed_at),
      }));
      return json({ users, callerId });
    }

    if (action === "set_role") {
      const userId = String(body?.user_id ?? "");
      const role = body?.role === null || body?.role === "none" ? null : String(body?.role ?? "");
      if (!UUID.test(userId)) return json({ error: "Invalid user id" }, 400);
      if (role !== null && role !== "admin" && role !== "editor")
        return json({ error: "Invalid role" }, 400);

      const roles = await loadRoles();
      const current = roles.find((r) => r.user_id === userId)?.role ?? null;
      if (current === "admin" && role !== "admin") {
        if (userId === callerId) return json({ error: "You can't change your own admin role." }, 400);
        if ((await countAdmins()) <= 1) return json({ error: "At least one admin must remain." }, 400);
      }

      await admin.from("user_roles").delete().eq("user_id", userId);
      if (role) {
        const { error } = await admin.from("user_roles").insert({ user_id: userId, role });
        if (error) return json({ error: error.message }, 400);
      }
      return json({ ok: true });
    }

    if (action === "create_user") {
      const email = String(body?.email ?? "").trim().toLowerCase();
      const password = String(body?.password ?? "");
      const role = body?.role === "none" ? null : String(body?.role ?? "editor");
      if (!EMAIL.test(email) || email.length > 255) return json({ error: "Invalid email" }, 400);
      if (password.length < 6 || password.length > 72)
        return json({ error: "Password must be 6-72 characters" }, 400);
      if (role !== null && role !== "admin" && role !== "editor")
        return json({ error: "Invalid role" }, 400);

      const { data: created, error } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });
      if (error || !created.user) return json({ error: error?.message ?? "Create failed" }, 400);

      await admin.from("user_roles").delete().eq("user_id", created.user.id);
      if (role) await admin.from("user_roles").insert({ user_id: created.user.id, role });
      return json({ ok: true, id: created.user.id });
    }

    if (action === "delete_user") {
      const userId = String(body?.user_id ?? "");
      if (!UUID.test(userId)) return json({ error: "Invalid user id" }, 400);
      if (userId === callerId) return json({ error: "You can't delete your own account." }, 400);

      const roles = await loadRoles();
      const current = roles.find((r) => r.user_id === userId)?.role ?? null;
      if (current === "admin" && (await countAdmins()) <= 1)
        return json({ error: "At least one admin must remain." }, 400);

      await admin.from("user_roles").delete().eq("user_id", userId);
      const { error } = await admin.auth.admin.deleteUser(userId);
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    if (action === "set_password") {
      const userId = String(body?.user_id ?? "");
      const password = String(body?.password ?? "");
      if (!UUID.test(userId)) return json({ error: "Invalid user id" }, 400);
      if (password.length < 6 || password.length > 72)
        return json({ error: "Password must be 6-72 characters" }, 400);
      const { error } = await admin.auth.admin.updateUserById(userId, { password });
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    if (action === "__unused_delete_user") {
      const userId = String(body?.user_id ?? "");
      if (!UUID.test(userId)) return json({ error: "Invalid user id" }, 400);
      if (userId === callerId) return json({ error: "You can't delete your own account." }, 400);

      const roles = await loadRoles();
      const current = roles.find((r) => r.user_id === userId)?.role ?? null;
      if (current === "admin" && (await countAdmins()) <= 1)
        return json({ error: "At least one admin must remain." }, 400);

      await admin.from("user_roles").delete().eq("user_id", userId);
      const { error } = await admin.auth.admin.deleteUser(userId);
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Unexpected error" }, 500);
  }
});
