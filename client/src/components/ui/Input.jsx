import React from "react";

export function Input({ label, error, className = "", ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-1.5">{label}</label>}
      <input
        className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-slate-800 dark:border-slate-800 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/60 transition-all duration-200 placeholder:text-slate-500 text-sm ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
    </div>
  );
}

export function Select({ label, options = [], className = "", ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-1.5">{label}</label>}
      <select
        className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-slate-800 dark:border-slate-800 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all duration-200 text-sm ${className}`}
        {...props}
      >
        {options.map((opt, i) => (
          <option key={i} value={opt.value || opt} className="bg-slate-900 text-slate-100 dark:bg-slate-900 light:bg-white light:text-slate-900">
            {opt.label || opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Textarea({ label, className = "", ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-1.5">{label}</label>}
      <textarea
        rows={3}
        className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-slate-800 dark:border-slate-800 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all duration-200 placeholder:text-slate-500 text-sm ${className}`}
        {...props}
      />
    </div>
  );
}
