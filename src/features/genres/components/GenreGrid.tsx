"use client";

import { Genre } from "../types";
import { GenreCard } from "./GenreCard";

interface GenreGridProps {
  genres: Genre[];
  onSelectGenre: (genre: Genre) => void;
}

export function GenreGrid({ genres, onSelectGenre }: GenreGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {genres.map((genre) => (
        <GenreCard key={genre.id} genre={genre} onClick={onSelectGenre} />
      ))}
    </div>
  );
}