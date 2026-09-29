// src/features/show/types/show.types.ts

export interface Actor {
  id: string;
  name: string;
  character: string;
  imageUrl: string;
  role?: string;
  characterBio?: string;
}

export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  duration: string;
  thumbnailUrl: string;
  overview: string;
}

export interface FilmCarouselItem {
  id: string;
  title: string;
  koreanTitle?: string;
  posterUrl: string;
  backdropUrl?: string;
  badgeIcon?: "crown" | "geometric";
  year?: number;
  rating?: number;
  genre?: string;
  synopsis?: string;
  trailerUrl?: string;
}

export interface ShowDetails {
  id: string;
  title: string;
  koreanTitle?: string;
  subtitle?: string;
  rating: string;
  score?: number;
  year: number;
  episodes: number;
  genres: string[];
  heroImage: string;
  backdropImage?: string;
  synopsis: string;
  network?: string;
  status?: string;
  director?: string;
  actors: Actor[];
  selectedFilms: FilmCarouselItem[];
  episodeList?: Episode[];
}