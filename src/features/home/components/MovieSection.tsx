"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "@/features/home/type";
import { MovieCard } from "./MovieCard";
import { useTranslations } from "@/i18n/navigation";

interface SectionProps {
  title: string;
  movies: Movie[];
  showSoonBadge?: boolean;
}

export function MovieSection({
  title,
  movies,
  showSoonBadge = false,
}: SectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("home");

  const handleScroll = (direction: "left" | "right") => {
    if (containerRef.current) {
      const offset = direction === "left" ? -450 : 450;
      containerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-amber-500 rounded-full" />
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-wide">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-xs font-semibold text-amber-500 hover:text-amber-400 transition-colors">
            {t("viewAll")}
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              className="p-1.5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              className="p-1.5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div
        ref={containerRef}
        className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 pb-2"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            className="w-full"
            showSoonBadge={showSoonBadge}
          />
        ))}
      </div>
    </section>
  );
}
