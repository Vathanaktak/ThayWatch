export interface Movie {
  id: string;
  title: string;
  year: number;
  duration?: string;
  rating: number;
  genres?: string[];
  synopsis?: string;
  posterUrl: string;
  backdropUrl?: string;
  isHero?: boolean;
}