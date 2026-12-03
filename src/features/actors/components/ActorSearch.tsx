"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "@/i18n/navigation";

interface ActorSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ActorSearch({ value, onChange }: ActorSearchProps) {
  const t = useTranslations("actors");

  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("searchPlaceholder")}
        className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm rounded-lg bg-slate-100 dark:bg-[#12141d] text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-amber-500/60 transition-all shadow-xs"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
