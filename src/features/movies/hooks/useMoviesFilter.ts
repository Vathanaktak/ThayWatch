import { useState, useMemo, useEffect } from 'react';
import { Movie } from '../types';
import { useMovieTitle } from '../translateMovie';

export function useMoviesFilter(initialMovies: Movie[], itemsPerPage = 10) {
  const translateTitle = useMovieTitle();
  const [moviesList, setMoviesList] = useState<Movie[]>(initialMovies);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All Genres');
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [selectedLang, setSelectedLang] = useState('All Languages');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('Highest Rated');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredMovies = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return moviesList
      .filter((movie) => {
        const localizedTitle = translateTitle(movie.title).toLowerCase();
        const matchesSearch =
          movie.title.toLowerCase().includes(q) ||
          localizedTitle.includes(q) ||
          movie.director.toLowerCase().includes(q) ||
          movie.genre.toLowerCase().includes(q);

        const matchesGenre = selectedGenre === 'All Genres' || movie.genre === selectedGenre;
        const matchesYear = selectedYear === 'All Years' || movie.year.toString() === selectedYear;
        const matchesLang = selectedLang === 'All Languages' || movie.language === selectedLang;
        const matchesRating = movie.rating >= minRating;

        return matchesSearch && matchesGenre && matchesYear && matchesLang && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'Highest Rated') return b.rating - a.rating;
        if (sortBy === 'Release Year (Newest)') return b.year - a.year;
        if (sortBy === 'Release Year (Oldest)') return a.year - b.year;
        if (sortBy === 'Title (A-Z)')
          return translateTitle(a.title).localeCompare(translateTitle(b.title));
        return 0;
      });
  }, [moviesList, searchQuery, selectedGenre, selectedYear, selectedLang, minRating, sortBy, translateTitle]);

  const totalPages = Math.ceil(filteredMovies.length / itemsPerPage) || 1;

  const paginatedMovies = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredMovies.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredMovies, currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedGenre, selectedYear, selectedLang, minRating, sortBy]);

  return {
    moviesList,
    setMoviesList,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedYear,
    setSelectedYear,
    selectedLang,
    setSelectedLang,
    minRating,
    setMinRating,
    sortBy,
    setSortBy,
    currentPage,
    setCurrentPage,
    totalPages,
    filteredMovies,
    paginatedMovies,
  };
}