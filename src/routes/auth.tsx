import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AUTH_INPUT, AUTH_PRIMARY, AuthNotice, AuthShell } from "@/components/skinvault/auth-shell";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { useAuthUser } from "@/lib/auth-context";

const TITLE = "Sign in or create an account — SkinVault";
const DESCRIPTION = "Sign in to SkinVault with your email and password, your Google account, or a link sent to your email.";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { mode?: "signup" } =>
    search["mode"] === "signup" ? { mode: "signup" } : {},
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "email" | "forgot";

const COPY: Record<Mode, { title: string; subtitle: string; submit: string }> = {
  signin: { title: "Welcome back", subtitle: "Sign in to your SkinVault account.", submit: "Sign in" },
  signup: { title: "Create your account", subtitle: "Sign up with an email and a password.", submit: "Sign up" },
  email: {
    title: "Continue with email only",
    subtitle: "No password needed. We'll email you a link that confirms your address and signs you in.",
    submit: "Email me a link",
  },
  forgot: {
    title: "Reset your password",
    subtitle: "Enter your email and we'll send you a link to choose a new password.",
    submit: "Send reset link",
  },
};

const TABS: { id: Mode; label: string }[] = [
  { id: "signin", label: "Sign in" },
  { id: "signup", label: "Sign up" },
  { id: "email", label: "Email only" },
];

function AuthPage() {
  const user = useAuthUser();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [mode, setMode] = useState<Mode>(search.mode ?? "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  const switchMode = (m: Mode) => {
    setMode(m);
    setError("");
    setSent("");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSent("");
    const address = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(address)) {
      setError("Please enter a valid email address.");
      return;
    }
    if ((mode === "signin" || mode === "signup") && password.length < 6) {
      setError("Your password needs at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: err } = await supabase.auth.signInWithPassword({ email: address, password });
        if (err) throw err;
        await navigate({ to: "/" });
      } else if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({
          email: address,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (err) throw err;
        if (data.session) await navigate({ to: "/" });
        else setSent(`Almost there! We sent a confirmation link to ${address}. Open it to finish signing up.`);
      } else if (mode === "email") {
        const { error: err } = await supabase.auth.signInWithOtp({
          email: address,
          options: { emailRedirectTo: window.location.origin },
        });
        if (err) throw err;
        setSent(`Check your inbox: we sent a link to ${address}. Open it to confirm your email and sign in.`);
      } else {
        const { error: err } = await supabase.auth.resetPasswordForEmail(address, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (err) throw err;
        setSent(`If an account exists for ${address}, a password reset link is on its way.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) {
      setError("Google sign-in didn't complete. Please try again.");
      return;
    }
    if (result.redirected) return;
    await navigate({ to: "/" });
  };

  const copy = COPY[mode];

  if (user) {
    return (
      <AuthShell title="You're signed in" subtitle={`Signed in as ${user.email ?? "your account"}.`}>
        <Link to="/" className={`${AUTH_PRIMARY} block text-center`}>
          Go to the marketplace
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title={copy.title} subtitle={copy.subtitle}>
      {mode !== "forgot" && (
        <>
          <div role="tablist" aria-label="Account options" className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/70">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={mode === t.id}
                onClick={() => switchMode(t.id)}
                className={`py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  mode === t.id
                    ? "bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={google}
            className="w-full h-11 inline-flex items-center justify-center gap-2.5 px-3 rounded-xl text-sm leading-5 font-medium transition cursor-pointer bg-white border border-[#747775] text-[#1F1F1F] hover:bg-slate-50 dark:bg-[#131314] dark:border-[#8E918F] dark:text-[#E3E3E3] dark:hover:bg-[#1f1f20]"
          >
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            Continue with Google
          </button>

          <div className="relative flex items-center">
            <div className="grow border-t border-slate-200 dark:border-slate-800" />
            <span className="shrink-0 mx-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Or with email
            </span>
            <div className="grow border-t border-slate-200 dark:border-slate-800" />
          </div>
        </>
      )}

      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={AUTH_INPUT}
          />
        </div>

        {(mode === "signin" || mode === "signup") && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Password
              </label>
              {mode === "signin" && (
                <button
                  type="button"
                  onClick={() => switchMode("forgot")}
                  className="text-xs font-semibold text-indigo-500 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <input
              id="auth-password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "signup" ? "At least 6 characters" : "Your password"}
              className={AUTH_INPUT}
            />
          </div>
        )}

        {error && <AuthNotice kind="error">{error}</AuthNotice>}
        {sent && <AuthNotice kind="success">{sent}</AuthNotice>}

        <button type="submit" disabled={busy} className={AUTH_PRIMARY}>
          {busy ? "Please wait…" : copy.submit}
        </button>
      </form>

      {mode === "forgot" && (
        <button
          type="button"
          onClick={() => switchMode("signin")}
          className="w-full text-sm font-semibold text-indigo-500 hover:underline cursor-pointer"
        >
          Back to sign in
        </button>
      )}
    </AuthShell>
  );
}
