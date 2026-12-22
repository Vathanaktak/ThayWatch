"use client";

import { Clapperboard } from "lucide-react";
import { Genre } from "../types";
import { GenreCard } from "./GenreCard";
import { useTranslations } from "@/i18n/navigation";

interface GenreGridProps {
  genres: Genre[];
  onSelectGenre: (genre: Genre) => void;
}

export function GenreGrid({ genres, onSelectGenre }: GenreGridProps) {
  const t = useTranslations("genres");

  if (genres.length === 0) {
    return (
      <div className="text-center py-20 px-4 border border-dashed rounded-3xl border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 flex flex-col items-center justify-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
          <Clapperboard className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t("noGenresFound")}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t("noGenresSubtitle")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {genres.map((genre) => (
        <GenreCard key={genre.id} genre={genre} onClick={onSelectGenre} />
      ))}
    </div>
  );
}
