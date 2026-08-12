import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ensureAdminUser } from "@/lib/cms.functions";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Admin Login | Self Publication Agency" }] }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Ensure the admin user exists (idempotent)
    ensureAdminUser({ data: undefined }).catch(() => {});
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) nav({ to: "/admin" });
    });
  }, [nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      // Make sure the admin user + role exist before we try to sign in
      await ensureAdminUser({ data: undefined });
      const normalizedUsername = username.trim().toLowerCase();
      const email = normalizedUsername === "admin" ? "admin@admin.com" : normalizedUsername;
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast.success("Welcome back");
      nav({ to: "/admin" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-ink to-slate-900 px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-10 shadow-2xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-teal text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-3xl text-ink">Admin Panel</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage site content</p>
        </div>
        <label className="mb-4 block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Username</span>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-border px-4 py-3 focus:border-teal focus:outline-none"
          />
        </label>
        <label className="mb-6 block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-border px-4 py-3 focus:border-teal focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3 font-semibold text-white transition-colors hover:bg-teal-deep disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Sign in
        </button>
      </form>
    </div>
  );
}
