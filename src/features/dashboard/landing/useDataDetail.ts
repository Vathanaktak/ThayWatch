// src/features/show/hooks/useShowData.ts
"use client";

import { useState, useMemo } from "react";
import { STUDY_GROUP_DATA } from "./data";
import { FilmCarouselItem } from "./types";
import { Movie } from "@/features/home/type";

export function useShowData() {
  const [activeFilmIndex, setActiveFilmIndex] = useState(1);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [searchKeywords, setSearchKeywords] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("Popularity");
  const [isTrailerModalOpen, setIsTrailerModalOpen] = useState(false);
  const [trailerMovie, setTrailerMovie] = useState<Movie | null>(null);

  const handlePrevFilm = () => {
    setActiveFilmIndex((prev) =>
      prev === 0 ? STUDY_GROUP_DATA.selectedFilms.length - 1 : prev - 1
    );
  };

  const handleNextFilm = () => {
    setActiveFilmIndex((prev) =>
      (prev + 1) % STUDY_GROUP_DATA.selectedFilms.length
    );
  };

  const handleSelectFilm = (index: number) => {
    setActiveFilmIndex(index);
  };

  // Convert FilmCarouselItem or ShowDetails to Movie format for WatchModal
  const openShowTrailer = () => {
    setTrailerMovie({
      id: STUDY_GROUP_DATA.id,
      title: STUDY_GROUP_DATA.title,
      year: STUDY_GROUP_DATA.year,
      rating: STUDY_GROUP_DATA.score || 9.4,
      genres: STUDY_GROUP_DATA.genres,
      duration: `${STUDY_GROUP_DATA.episodes} Episodes`,
      posterUrl: STUDY_GROUP_DATA.heroImage,
      backdropUrl: STUDY_GROUP_DATA.backdropImage || STUDY_GROUP_DATA.heroImage,
      synopsis: STUDY_GROUP_DATA.synopsis,
    });
    setIsTrailerModalOpen(true);
  };

  const openFilmTrailer = (film: FilmCarouselItem) => {
    setTrailerMovie({
      id: film.id,
      title: film.title,
      year: film.year || 2024,
      rating: film.rating || 9.0,
      genres: film.genre ? [film.genre] : ["Drama"],
      duration: "Series",
      posterUrl: film.posterUrl,
      backdropUrl: film.backdropUrl || film.posterUrl,
      synopsis: film.synopsis || "Exciting top-ranked drama series.",
    });
    setIsTrailerModalOpen(true);
  };

  const closeTrailer = () => {
    setIsTrailerModalOpen(false);
    setTrailerMovie(null);
  };

  // Filtered films if search query or genre filter is active
  const filteredFilms = useMemo(() => {
    return STUDY_GROUP_DATA.selectedFilms.filter((film) => {
      const matchesQuery =
        !searchKeywords.trim() ||
        film.title.toLowerCase().includes(searchKeywords.toLowerCase()) ||
        (film.koreanTitle &&
          film.koreanTitle.toLowerCase().includes(searchKeywords.toLowerCase()));

      const matchesGenre =
        selectedGenre === "All" ||
        !film.genre ||
        film.genre.toLowerCase().includes(selectedGenre.toLowerCase());

      return matchesQuery && matchesGenre;
    });
  }, [searchKeywords, selectedGenre]);

  const handleApplyFilter = (data: {
    query?: string;
    genre: string;
    sortBy: string;
  }) => {
    setSearchKeywords(data.query || "");
    setSelectedGenre(data.genre);
    setSortBy(data.sortBy);
    setIsFilterModalOpen(false);
  };

  const handleClearFilter = () => {
    setSearchKeywords("");
    setSelectedGenre("All");
    setSortBy("Popularity");
  };

  return {
    show: STUDY_GROUP_DATA,
    activeFilmIndex,
    isFilterModalOpen,
    searchKeywords,
    selectedGenre,
    sortBy,
    filteredFilms,
    isTrailerModalOpen,
    trailerMovie,
    setSearchKeywords,
    setIsFilterModalOpen,
    handlePrevFilm,
    handleNextFilm,
    handleSelectFilm,
    openShowTrailer,
    openFilmTrailer,
    closeTrailer,
    handleApplyFilter,
    handleClearFilter,
  };
}