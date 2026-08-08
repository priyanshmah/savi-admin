import React from "react";

export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className = "" }) {
  return (
    <div className={`flex items-center justify-between mb-4 pb-3 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200/80 ${className}`}>
      <div>
        <h3 className="text-lg font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">{title}</h3>
        {subtitle && <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
