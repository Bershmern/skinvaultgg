import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { AUTH_INPUT, AUTH_PRIMARY, AuthNotice, AuthShell } from "@/components/skinvault/auth-shell";
import { supabase } from "@/integrations/supabase/client";
import { useAuthUser } from "@/lib/auth-context";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a new password — SkinVault" },
      { name: "description", content: "Set a new password for your SkinVault account." },
      { property: "og:title", content: "Choose a new password — SkinVault" },
      { property: "og:description", content: "Set a new password for your SkinVault account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const user = useAuthUser();
  const navigate = useNavigate();
  const [isRecovery, setIsRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // The emailed link carries type=recovery; only then is this page allowed to set a password.
  useEffect(() => {
    if (window.location.hash.includes("type=recovery")) setIsRecovery(true);
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Your password needs at least 6 characters.");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    await navigate({ to: "/" });
  };

  if (!isRecovery || !user) {
    return (
      <AuthShell
        title="Reset link needed"
        subtitle={
          user === undefined
            ? "Checking your reset link…"
            : "This page opens from the reset link we email you. Request a new one if yours has expired."
        }
      >
        <Link to="/auth" className={`${AUTH_PRIMARY} block text-center`}>
          Back to sign in
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Choose a new password" subtitle={`For ${user.email ?? "your account"}.`}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="new-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            New password
          </label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className={AUTH_INPUT}
          />
        </div>
        {error && <AuthNotice kind="error">{error}</AuthNotice>}
        <button type="submit" disabled={busy} className={AUTH_PRIMARY}>
          {busy ? "Please wait…" : "Save new password"}
        </button>
      </form>
    </AuthShell>
  );
}
