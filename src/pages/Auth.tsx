import { FormEvent, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import Logo from "@/components/Logo";

const Auth = () => {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate("/admin", { replace: true });
  }, [session, loading, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast.success("Signed in");
      navigate("/admin");
    } catch (err: any) {
      toast.error(err.message ?? "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-2">
          <Logo to="/" size={56} textClassName="font-serif-display text-2xl text-tx" />
        </div>
        <p className="text-center text-[10px] tracking-[3px] uppercase text-gold mb-10">Admin Console</p>

        <form onSubmit={onSubmit} className="space-y-5 border border-border p-8">
          <h1 className="font-serif-display text-3xl font-light text-tx">Sign In</h1>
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
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border border-border px-4 py-3 pr-12 text-tx outline-none focus:border-[hsl(var(--gold))]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-txm hover:text-gold transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 border border-[hsl(var(--gold))] text-[11px] tracking-[3px] uppercase font-semibold text-gold hover:bg-gold hover:text-background transition-all disabled:opacity-50"
          >
            {busy ? "Please wait…" : "Sign In"}
          </button>
        </form>
        <p className="text-center text-[10px] tracking-[2px] uppercase text-txf mt-6">
          Authorized personnel only.
        </p>
      </div>
    </div>
  );
};

export default Auth;