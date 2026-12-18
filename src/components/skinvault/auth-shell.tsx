import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const AUTH_INPUT =
  "w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500";
export const AUTH_PRIMARY =
  "w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold transition shadow-lg shadow-indigo-500/20 cursor-pointer";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased flex flex-col items-center justify-center px-4 py-10">
      <Link to="/" className="flex items-center gap-2.5 mb-6">
        <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-indigo-500/25">
          S
        </div>
        <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Skin<span className="text-indigo-600 dark:text-indigo-400">Vault</span>
        </span>
      </Link>
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold tracking-tight">{title}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        {children}
      </div>
      <Link to="/" className="mt-6 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-500 font-medium">
        ← Back to the marketplace
      </Link>
    </div>
  );
}

export function AuthNotice({ kind, children }: { kind: "error" | "success"; children: ReactNode }) {
  return (
    <p
      role={kind === "error" ? "alert" : "status"}
      className={`text-sm rounded-xl px-3.5 py-2.5 border ${
        kind === "error"
          ? "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400"
          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
      }`}
    >
      {children}
    </p>
  );
}
