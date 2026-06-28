import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Auth = () => {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate("/admin", { replace: true });
  }, [session, loading, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Account created. Check email if confirmation required.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Signed in");
        navigate("/admin");
      }
    } catch (err: any) {
      toast.error(err.message ?? "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Link to="/" className="block font-serif-display text-2xl text-tx text-center mb-2">
          Ibrahim Kholilullah
        </Link>
        <p className="text-center text-[10px] tracking-[3px] uppercase text-gold mb-10">Admin Console</p>

        <form onSubmit={onSubmit} className="space-y-5 border border-border p-8">
          <h1 className="font-serif-display text-3xl font-light text-tx">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </h1>
          <div>
            <label className="text-[10px] tracking-[2px] uppercase text-txm">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full bg-transparent border border-border px-4 py-3 text-tx outline-none focus:border-[hsl(var(--gold))]"
            />
          </div>
          <div>
            <label className="text-[10px] tracking-[2px] uppercase text-txm">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full bg-transparent border border-border px-4 py-3 text-tx outline-none focus:border-[hsl(var(--gold))]"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 border border-[hsl(var(--gold))] text-[11px] tracking-[3px] uppercase font-semibold text-gold hover:bg-gold hover:text-background transition-all disabled:opacity-50"
          >
            {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Sign Up"}
          </button>
          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="block w-full text-center text-[10px] tracking-[2px] uppercase text-txm hover:text-gold"
          >
            {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </form>
        <p className="text-center text-[10px] tracking-[2px] uppercase text-txf mt-6">
          First account becomes admin automatically.
        </p>
      </div>
    </div>
  );
};

export default Auth;