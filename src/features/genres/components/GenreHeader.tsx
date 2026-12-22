"use client";

import { useTranslations } from "@/i18n/navigation";

interface GenreHeaderProps {
  onOpenAddModal: () => void;
}

export function GenreHeader({ onOpenAddModal }: GenreHeaderProps) {
  const t = useTranslations("genres");

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-sans">
          {t("subtitle")}
        </p>
      </div>

      <button
        onClick={onOpenAddModal}
        className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs tracking-wide transition-all shadow-lg shadow-amber-500/20 active:scale-95"
      >
        {t("addGenre")}
      </button>
    </div>
  );
}
