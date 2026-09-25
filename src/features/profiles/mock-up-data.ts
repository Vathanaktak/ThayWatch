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
      image:
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400",
      genre: "Sci-Fi",
    },
    {
      id: 2,
      title: "Oppenheimer",
      year: 2023,
      rating: 8.9,
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=400",
      genre: "Biography",
    },
  ],
  watchlist: [
    {
      id: 3,
      title: "Blade Runner 2049",
      year: 2017,
      rating: 8.0,
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400",
      genre: "Sci-Fi",
    },
    {
      id: 4,
      title: "Interstellar",
      year: 2014,
      rating: 8.7,
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400",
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
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400",
      genre: "Comedy/Drama",
    },
    {
      id: 6,
      title: "The Zone of Interest",
      year: 2023,
      rating: 7.6,
      watchedDate: "1 week ago",
      image:
        "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400",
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
