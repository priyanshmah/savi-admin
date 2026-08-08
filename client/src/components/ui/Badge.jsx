import React from "react";

export function Badge({ children, variant = "default", className = "" }) {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-150";

  const variants = {
    default: "bg-slate-800 text-slate-200 border-slate-700 dark:bg-slate-800 dark:text-slate-200 light:bg-slate-100 light:text-slate-800",
    success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 dark:text-emerald-400 light:bg-emerald-100 light:text-emerald-800 light:border-emerald-200",
    warning: "bg-amber-500/15 text-amber-400 border-amber-500/30 dark:text-amber-400 light:bg-amber-100 light:text-amber-800 light:border-amber-200",
    danger: "bg-rose-500/15 text-rose-400 border-rose-500/30 dark:text-rose-400 light:bg-rose-100 light:text-rose-800 light:border-rose-200",
    info: "bg-sky-500/15 text-sky-400 border-sky-500/30 dark:text-sky-400 light:bg-sky-100 light:text-sky-800 light:border-sky-200",
    purple: "bg-purple-500/15 text-purple-400 border-purple-500/30 dark:text-purple-400 light:bg-purple-100 light:text-purple-800 light:border-purple-200",
    gold: "bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border-amber-500/40 font-bold shadow-sm shadow-amber-500/10",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
