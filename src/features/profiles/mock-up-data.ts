import type { MoviesState, Profile } from "./types";

export const INITIAL_PROFILE: Profile = {
  name: "Alex Morgan",
  email: "alex.morgan@email.com",
  bio: "Cinephile & film critic enthusiast. Passionate about sci-fi thrillers, neo-noir, and indie classics.",
  avatar:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  favoriteGenre: "Sci-Fi & Thriller",
  joinedDate: "January 2024",
};

export const SAMPLE_MOVIES: MoviesState = {
  favorites: [
    {
      id: 1,
      title: "Dune: Part Two",
      year: 2024,
      rating: 8.6,
      image: "/movie-pic/Crofilm.jpg",
      genre: "Sci-Fi",
    },
    {
      id: 2,
      title: "Oppenheimer",
      year: 2023,
      rating: 8.9,
      image: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
      genre: "Biography",
    },
  ],
  watchlist: [
    {
      id: 3,
      title: "Blade Runner 2049",
      year: 2017,
      rating: 8.0,
      image: "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
      genre: "Sci-Fi",
    },
    {
      id: 4,
      title: "Interstellar",
      year: 2014,
      rating: 8.7,
      image: "/movie-pic/photo_2024-05-21 18_01_22.avif",
      genre: "Sci-Fi",
    },
  ],
  history: [
    {
      id: 5,
      title: "Poor Things",
      year: 2023,
      rating: 7.9,
      watchedDate: "2 days ago",
      image: "/movie-pic/images.jpg",
      genre: "Comedy/Drama",
    },
    {
      id: 6,
      title: "The Zone of Interest",
      year: 2023,
      rating: 7.6,
      watchedDate: "1 week ago",
      image: "/movie-pic/images (1).jpg",
      genre: "Drama",
    },
  ],
  reviews: [
    {
      id: 1,
      movieTitle: "Dune: Part Two",
      rating: 5,
      date: "Mar 12, 2024",
      comment:
        "A visual masterpiece that elevates the sci-fi genre to unprecedented heights. Denis Villeneuve is a master of scale.",
    },
    {
      id: 2,
      movieTitle: "Oppenheimer",
      rating: 4.5,
      date: "Feb 28, 2024",
      comment:
        "Incredible sound design and power-house performance by Cillian Murphy. The courtroom drama elements are tight and tense.",
    },
  ],
};
