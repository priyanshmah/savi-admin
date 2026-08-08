import React from "react";

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  onClick,
  type = "button",
  ...props
}) {
  const base = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-95";
  
  const variants = {
    primary: "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold shadow-lg shadow-amber-500/20 border border-amber-400/30",
    secondary: "bg-slate-800/80 hover:bg-slate-700/80 text-slate-100 border border-slate-700/60 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 light:bg-slate-100 light:hover:bg-slate-200 light:text-slate-900 light:border-slate-300",
    danger: "bg-rose-600/90 hover:bg-rose-500 text-white shadow-md shadow-rose-900/30 border border-rose-500/30",
    outline: "border border-amber-500/50 text-amber-400 hover:bg-amber-500/10 dark:text-amber-400 light:text-amber-600",
    ghost: "text-slate-300 hover:bg-slate-800/60 hover:text-white light:text-slate-700 light:hover:bg-slate-200/60",
    gold: "bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 text-slate-950 font-bold shadow-md shadow-amber-500/20",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2.5",
    icon: "p-2 rounded-xl",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
