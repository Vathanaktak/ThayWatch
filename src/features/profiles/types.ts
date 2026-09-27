export type ThemeMode = "dark" | "light";
export type MovieCategory = "favorites" | "watchlist" | "history";
export type ProfileTab =
  | "Overview"
  | "Favorites"
  | "Watchlist"
  | "Watch History"
  | "My Reviews";

export interface ProfileMovie {
  id: number;
  title: string;
  year: number;
  rating: number;
  image: string;
  genre: string;
  watchedDate?: string;
}

export interface ProfileReview {
  id: number;
  movieTitle: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Profile {
  name: string;
  email: string;
  bio: string;
  avatar: string;
  favoriteGenre: string;
  joinedDate: string;
}

export interface MoviesState {
  favorites: ProfileMovie[];
  watchlist: ProfileMovie[];
  history: ProfileMovie[];
  reviews: ProfileReview[];
}

export interface ProfileFormValues {
  name: string;
  email: string;
  bio: string;
  avatar: string;
  favoriteGenre: string;
  joinedDate: string;
}

export interface AddMovieFormValues {
  title: string;
  year: string;
  rating: string;
  genre: string;
}
