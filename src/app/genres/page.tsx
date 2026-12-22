"use client";

import React, { useState, useMemo } from "react";
import { INITIAL_GENRES } from "@/features/genres/data";
import { Genre, Film } from "@/features/genres/types";
import { AddGenreFormData } from "@/features/genres/schema";
import { GenreHeader } from "@/features/genres/components/GenreHeader";
import { GenreGrid } from "@/features/genres/components/GenreGrid";
import { GenreFilterBar } from "@/features/genres/components/GenreFilterBar";
import { GenreDetailModal } from "@/features/genres/components/GenreDetailModal";
import { AddGenreModal } from "@/features/genres/components/AddGenreModal";
import { getTranslatedGenreTitle } from "@/features/genres/translateGenre";
import { useTranslations } from "@/i18n/navigation";

export default function GenresPage() {
  const t = useTranslations("genres");
  const [genres, setGenres] = useState<Genre[]>(INITIAL_GENRES);
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "has-films" | "empty">(
    "all",
  );

  // Search and filter logic (matches both English and localized Khmer names)
  const filteredGenres = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return genres.filter((genre) => {
      const localizedTitle = getTranslatedGenreTitle(
        genre.id,
        genre.title,
        t,
      ).toLowerCase();
      const matchesSearch =
        genre.title.toLowerCase().includes(query) ||
        localizedTitle.includes(query);

      if (!matchesSearch) return false;

      if (filterMode === "has-films")
        return genre.films.length > 0 || genre.count > 0;
      if (filterMode === "empty")
        return genre.films.length === 0 && genre.count === 0;

      return true;
    });
  }, [genres, searchQuery, filterMode, t]);

  // Add a new genre dynamically
  const handleAddGenre = (data: AddGenreFormData) => {
    const badgeStyles: Record<
      AddGenreFormData["badgeColor"],
      Pick<Genre, "badgeBg" | "badgeText" | "countColor">
    > = {
      amber: {
        badgeBg: "bg-amber-500/15 border border-amber-500/30",
        badgeText: "text-amber-500",
        countColor: "text-amber-500",
      },
      red: {
        badgeBg: "bg-red-500/15 border border-red-500/30",
        badgeText: "text-red-500",
        countColor: "text-red-500",
      },
      emerald: {
        badgeBg: "bg-emerald-500/15 border border-emerald-500/30",
        badgeText: "text-emerald-500",
        countColor: "text-emerald-500",
      },
      sky: {
        badgeBg: "bg-sky-500/15 border border-sky-500/30",
        badgeText: "text-sky-500",
        countColor: "text-sky-500",
      },
      purple: {
        badgeBg: "bg-violet-500/15 border border-violet-500/30",
        badgeText: "text-violet-500",
        countColor: "text-violet-500",
      },
      rose: {
        badgeBg: "bg-rose-500/15 border border-rose-500/30",
        badgeText: "text-rose-500",
        countColor: "text-rose-500",
      },
    };

    const style = badgeStyles[data.badgeColor];

    const newGenre: Genre = {
      id: data.title.toLowerCase().replace(/\s+/g, "-"),
      title: data.title,
      count: 0,
      icon: data.icon,
      badgeBg: style.badgeBg,
      badgeText: style.badgeText,
      countColor: style.countColor,
      films: [],
    };

    setGenres((prev) => [...prev, newGenre]);
  };

  // Add a film to a specific genre dynamically
  const handleAddFilmToGenre = (genreId: string, film: Film) => {
    setGenres((prev) =>
      prev.map((g) => {
        if (g.id === genreId) {
          const updatedFilms = [...g.films, film];
          return {
            ...g,
            films: updatedFilms,
            count: updatedFilms.length,
          };
        }
        return g;
      }),
    );

    // Update active modal view if it's currently selected
    if (selectedGenre && selectedGenre.id === genreId) {
      setSelectedGenre((prev) =>
        prev
          ? {
              ...prev,
              films: [...prev.films, film],
              count: prev.films.length + 1,
            }
          : null,
      );
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07090e] dark:text-slate-100 p-6 sm:p-10 lg:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-300 transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header with Title and Add Genre Trigger */}
        <GenreHeader onOpenAddModal={() => setIsAddModalOpen(true)} />

        {/* Live Filter Bar */}
        <GenreFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterMode={filterMode}
          onFilterModeChange={setFilterMode}
        />

        {/* Interactive Responsive Genre Grid */}
        <GenreGrid
          genres={filteredGenres}
          onSelectGenre={(genre) => setSelectedGenre(genre)}
        />

        {/* Modal: View Films within Selected Genre */}
        <GenreDetailModal
          genre={genres.find((g) => g.id === selectedGenre?.id) || selectedGenre}
          onClose={() => setSelectedGenre(null)}
          onAddFilmToGenre={handleAddFilmToGenre}
        />

        {/* Modal: Create New Genre */}
        <AddGenreModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAddGenre={handleAddGenre}
        />
      </div>
    </main>
  );
}
