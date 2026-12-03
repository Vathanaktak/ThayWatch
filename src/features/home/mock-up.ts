import { Movie } from "./type";

export const FEATURED_HERO_MOVIES: Movie[] = [
  {
    id: "hero-1",
    title: "Shadow Protocol",
    year: 2024,
    duration: "2h 11m",
    rating: 8.1,
    genres: ["Thriller", "Action"],
    synopsis:
      "A former intelligence operative uncovers a global conspiracy that reaches the highest levels of power. With every ally suspect, she must navigate a world of shadows where trust is the most lethal weapon.",
    posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
  {
    id: "hero-2",
    title: "Stellar Requiem",
    year: 2024,
    duration: "2h 45m",
    rating: 8.7,
    genres: ["Sci-Fi", "Adventure"],
    synopsis:
      "A deep-space expedition to the edge of a dying galaxy unveils secrets that could either save humanity or shatter reality itself.",
    posterUrl: "/movie-pic/Crofilm.jpg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
  {
    id: "hero-3",
    title: "The Wandering Glass",
    year: 2023,
    duration: "2h 05m",
    rating: 8.9,
    genres: ["Fantasy", "Mystery"],
    synopsis:
      "An ancient mirror found in a subterranean vault opens portals to forgotten realms and lost memories.",
    posterUrl: "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
  {
    id: "hero-4",
    title: "Crimson Harbinger",
    year: 2024,
    duration: "2h 20m",
    rating: 8.4,
    genres: ["Thriller", "Cyberpunk"],
    synopsis:
      "Detectives race against time as a mysterious figure leaves cryptic technological puzzles across a neon-lit metropolis.",
    posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
    backdropUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
  },
  {
    id: "hero-5",
    title: "Quantum Fracture",
    year: 2023,
    duration: "1h 58m",
    rating: 8.2,
    genres: ["Sci-Fi", "Action"],
    synopsis:
      "When a particle accelerator test tears alternate realities open, a group of scientists must stabilize the rift before timeline collapse.",
    posterUrl: "/movie-pic/images.jpg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
];

export const HERO_MOVIE: Movie = FEATURED_HERO_MOVIES[0];

export const TRENDING_MOVIES: Movie[] = [
  {
    id: "m-1",
    title: "Stellar Requiem",
    year: 2024,
    rating: 8.7,
    posterUrl: "/movie-pic/Crofilm.jpg",
  },
  {
    id: "m-2",
    title: "Shadow Protocol",
    year: 2024,
    rating: 8.1,
    posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
  },
  {
    id: "m-3",
    title: "The Neon Meridian",
    year: 2024,
    rating: 7.9,
    posterUrl: "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: "m-4",
    title: "Crimson Harbinger",
    year: 2024,
    rating: 8.4,
    posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
  },
  {
    id: "m-5",
    title: "Quantum Fracture",
    year: 2023,
    rating: 8.2,
    posterUrl: "/movie-pic/images.jpg",
  },
  {
    id: "m-6",
    title: "Viper's Nest",
    year: 2024,
    rating: 7.3,
    posterUrl: "/movie-pic/images (1).jpg",
  },
  {
    id: "m-7",
    title: "Apex Predator",
    year: 2024,
    rating: 7.4,
    posterUrl: "/movie-pic/images (2).jpg",
  },
];

export const TOP_RATED_MOVIES: Movie[] = [
  { id: "tr-1", title: "Stellar Requiem", year: 2024, rating: 8.7, posterUrl: "/movie-pic/images (3).jpg" },
  { id: "tr-2", title: "Crimson Harbinger", year: 2024, rating: 8.4, posterUrl: "/movie-pic/e8798a_22d5862ea7824ae0ac17770eb85ffe71~mv2.avif" },
  { id: "tr-3", title: "The Wandering Glass", year: 2023, rating: 7.9, posterUrl: "/movie-pic/b37c149afd8a46f569923e734bbe9ad1.jpg" },
  { id: "tr-4", title: "Dark Meridian", year: 2023, rating: 7.8, posterUrl: "/movie-pic/Crofilm.jpg" },
  { id: "tr-5", title: "Quantum Fracture", year: 2023, rating: 8.2, posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg" },
  { id: "tr-6", title: "Fracture Point", year: 2023, rating: 8.5, posterUrl: "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg" },
  { id: "tr-7", title: "The Glass Garden", year: 2023, rating: 8.5, posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif" },
];

export const COMING_SOON_MOVIES: Movie[] = [
  { id: "cs-1", title: "Aether", year: 2025, rating: 0, posterUrl: "/movie-pic/images.jpg" },
  { id: "cs-2", title: "Cascade", year: 2025, rating: 0, posterUrl: "/movie-pic/images (1).jpg" },
  { id: "cs-3", title: "Solstice", year: 2025, rating: 0, posterUrl: "/movie-pic/images (2).jpg" },
];