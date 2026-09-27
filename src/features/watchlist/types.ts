export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  genre: string;
  posterUrl: string;
  overview?: string;
  director?: string;
}