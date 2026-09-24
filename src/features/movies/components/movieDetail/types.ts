export interface CastMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export interface RatingBreakdown {
  stars: number;
  count: number;
}

export interface Review {
  id: string;
  author: string;
  avatarUrl: string;
  rating: number;
  date: string;
  comment: string;
  likes: number;
}

export interface MovieDetail {
  id: string;
  title: string;
  genres: string[];
  rating: number;
  reviewCount: number;
  year: number;
  duration: string;
  language: string;
  director: string;
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  ratingBreakdown: RatingBreakdown[];
  cast: CastMember[];
  reviews: Review[];
  similarMovies: Array<{
    id: string;
    title: string;
    year: number;
    rating: number;
    posterUrl: string;
  }>;
}