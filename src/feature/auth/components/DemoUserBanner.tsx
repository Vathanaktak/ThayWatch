"use client";

import React from "react";

interface DemoUserBannerProps {
  onDemoClick: () => void;
  disabled?: boolean;
}

export function DemoUserBanner({ onDemoClick, disabled }: DemoUserBannerProps) {
  return (
    <button
      type="button"
      onClick={onDemoClick}
      disabled={disabled}
      className="w-full mt-4 py-3 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 shadow-xs transition-colors duration-200 cursor-pointer disabled:opacity-50 dark:bg-[#1a1b26]/80 dark:hover:bg-[#222433] dark:text-slate-300 dark:border-slate-800/60 dark:shadow-none"
    >
      Demo: click Sign In to enter as{" "}
      <span className="text-amber-700 dark:text-[#facc15] font-bold">Alex Morgan</span>
    </button>
  );
}