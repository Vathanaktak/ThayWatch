import type { MoviesState, Profile } from "./types";

export const INITIAL_PROFILE: Profile = {
  name: "Alex Morgan",
  email: "alex.morgan@email.com",
  bio: "Cinephile & film critic enthusiast. Passionate about Khmer cinema, supernatural horror, and classic folklore dramas.",
  avatar:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  favoriteGenre: "Horror & Drama",
  joinedDate: "January 2024",
};

export const SAMPLE_MOVIES: MoviesState = {
  favorites: [
    {
      id: 1,
      title: "The Crocodile",
      year: 2005,
      rating: 8.5,
      image: "/movie-pic/Crofilm.jpg",
      genre: "Action",
    },
    {
      id: 2,
      title: "The Night Curse of Reatrei",
      year: 2024,
      rating: 8.6,
      image: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
      genre: "Horror",
    },
  ],
  watchlist: [
    {
      id: 3,
      title: "AMA",
      year: 2025,
      rating: 8.9,
      image:
        "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
      genre: "Horror",
    },
    {
      id: 4,
      title: "Where's My Head?",
      year: 2024,
      rating: 8.4,
      image: "/movie-pic/photo_2024-05-21 18_01_22.avif",
      genre: "Horror",
    },
  ],
  history: [
    {
      id: 5,
      title: "Tum Teav",
      year: 2003,
      rating: 8.8,
      watchedDate: "2 days ago",
      image: "/movie-pic/images.jpg",
      genre: "Romance/Drama",
    },
    {
      id: 6,
      title: "The Offspring",
      year: 2025,
      rating: 8.3,
      watchedDate: "1 week ago",
      image: "/movie-pic/images (1).jpg",
      genre: "Drama",
    },
  ],
  reviews: [
    {
      id: 1,
      movieTitle: "The Night Curse of Reatrei",
      rating: 5,
      date: "Mar 16, 2024",
      comment:
        "Atmospheric cinematography and chilling suspense from start to finish. Leak Lyda crafted one of the best modern Khmer horror films.",
    },
    {
      id: 2,
      movieTitle: "AMA",
      rating: 4.5,
      date: "May 15, 2025",
      comment:
        "Incredible tension and emotional weight around family greed and ancestral curses. Truly unsettling and memorable.",
    },
  ],
};
