import * as React from "react";

interface GlowBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "amber";
  children: React.ReactNode;
}

export function GlowBadge({
  variant = "primary",
  className = "",
  children,
  ...props
}: GlowBadgeProps) {
  const variants = {
    primary:
      "inline-flex items-center gap-2 rounded-full border border-rose-500/30 dark:border-rose-500/50 bg-rose-500/10 dark:bg-rose-500/15 text-rose-700 dark:text-rose-200 shadow-sm dark:shadow-[0_0_25px_rgba(255,0,85,0.35)] transition-colors",
    secondary:
      "inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-[0_0_18px_rgba(255,255,255,0.08)] transition-colors",
    amber:
      "inline-flex items-center gap-2 rounded-full border border-amber-500/30 dark:border-amber-500/50 bg-amber-500/10 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 shadow-sm dark:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-colors",
  };

  return (
    <div
      className={`${variants[variant]} px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
