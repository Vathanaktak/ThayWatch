// export interface Movie {
//   id: string;
//   title: string;
//   poster: string;
//   backdrop: string;
//   rating: number;
//   year: number;
//   genre: string;
//   language: string;
//   duration: string;
//   director: string;
//   cast: string[];
//   synopsis: string;
//   trailerUrl: string;
//   featured: boolean;
//   posterUrl: string;
//   backdropUrl: string;
// }

export interface Movie {
  id: string;
  title: string;
  director: string;
  year: number;
  rating: number;
  genre: string;
  language: string;
  duration: string;
  posterUrl: string;
  backdropUrl: string;
  synopsis: string;
}

export type MovieGridItem = Pick<
  Movie,
  "id" | "title" | "year" | "rating" | "posterUrl"
>;

export interface FilterState {
  searchQuery: string;
  selectedGenre: string;
  selectedYear: string;
  selectedLang: string;
  minRating: number;
  sortBy: string;
}

export interface ArchitectureNode {
  name: string;
  type: "folder" | "file";
  desc?: string;
  children?: ArchitectureNode[];
}
