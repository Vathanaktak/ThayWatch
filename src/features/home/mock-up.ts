import { Movie } from "./type";

export const FEATURED_HERO_MOVIES: Movie[] = [
  {
    id: "hero-1",
    title: "The Night Curse of Reatrei",
    year: 2024,
    duration: "1h 48m",
    rating: 8.6,
    genres: ["Horror", "Mystery"],
    synopsis:
      "New residents move into an abandoned orphanage in 1993, unaware it is haunted by the vengeful spirit of Reatrei, a caretaker falsely accused of historical murders.",
    posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
  {
    id: "hero-2",
    title: "The Dark Mother",
    year: 2023,
    duration: "1h 45m",
    rating: 8.7,
    genres: ["Horror", "Drama"],
    synopsis:
      "After tragedy strikes her child, a grieving mother returns as a relentless vengeful spirit to haunt everyone in the village who wronged her family.",
    posterUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
  {
    id: "hero-3",
    title: "AMA",
    year: 2025,
    duration: "1h 50m",
    rating: 8.9,
    genres: ["Horror", "Thriller"],
    synopsis:
      "Driven by human greed, a fractured family exhumes their late grandmother’s grave, unleashing a terrifying ancestral curse inspired by real events.",
    posterUrl:
      "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
  {
    id: "hero-4",
    title: "Where's My Head?",
    year: 2024,
    duration: "1h 30m",
    rating: 8.4,
    genres: ["Horror", "Drama"],
    synopsis:
      "A single mother and horror writer rents an inexpensive room where a dancer was once brutally beheaded, forcing her to find the spirit’s missing head to save her daughter.",
    posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
    backdropUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
  },
  {
    id: "hero-5",
    title: "The Crocodile",
    year: 2005,
    duration: "1h 55m",
    rating: 8.5,
    genres: ["Action", "Horror"],
    synopsis:
      "When a giant man-eating crocodile terrorizes a riverside village in Cambodia, a fearless hunter sets out to track down the beast and protect his family.",
    posterUrl: "/movie-pic/Crofilm.jpg",
    backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  },
];

export const HERO_MOVIE: Movie = FEATURED_HERO_MOVIES[0];

export const TRENDING_MOVIES: Movie[] = [
  {
    id: "m-1",
    title: "The Crocodile",
    year: 2005,
    rating: 8.5,
    posterUrl: "/movie-pic/Crofilm.jpg",
  },
  {
    id: "m-2",
    title: "The Night Curse of Reatrei",
    year: 2024,
    rating: 8.6,
    posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
  },
  {
    id: "m-3",
    title: "AMA",
    year: 2025,
    rating: 8.9,
    posterUrl:
      "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: "m-4",
    title: "Where's My Head?",
    year: 2024,
    rating: 8.4,
    posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
  },
  {
    id: "m-5",
    title: "Tum Teav",
    year: 2003,
    rating: 8.8,
    posterUrl: "/movie-pic/images.jpg",
  },
  {
    id: "m-6",
    title: "The Offspring",
    year: 2025,
    rating: 8.3,
    posterUrl: "/movie-pic/images (1).jpg",
  },
  {
    id: "m-7",
    title: "Ancient Village",
    year: 2026,
    rating: 8.2,
    posterUrl: "/movie-pic/images (2).jpg",
  },
];

export const TOP_RATED_MOVIES: Movie[] = [
  {
    id: "tr-1",
    title: "Missing Body",
    year: 2026,
    rating: 7.9,
    posterUrl: "/movie-pic/images (3).jpg",
  },
  {
    id: "tr-2",
    title: "Unseen Doctor",
    year: 2025,
    rating: 8.1,
    posterUrl: "/movie-pic/e8798a_22d5862ea7824ae0ac17770eb85ffe71~mv2.avif",
  },
  {
    id: "tr-3",
    title: "Tep Thida Pkol Meas",
    year: 2021,
    rating: 8.3,
    posterUrl: "/movie-pic/b37c149afd8a46f569923e734bbe9ad1.jpg",
  },
  {
    id: "tr-4",
    title: "The Crocodile",
    year: 2005,
    rating: 8.5,
    posterUrl: "/movie-pic/Crofilm.jpg",
  },
  {
    id: "tr-5",
    title: "The Night Curse of Reatrei",
    year: 2024,
    rating: 8.6,
    posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
  },
  {
    id: "tr-6",
    title: "AMA",
    year: 2025,
    rating: 8.9,
    posterUrl:
      "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: "tr-7",
    title: "Where's My Head?",
    year: 2024,
    rating: 8.4,
    posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
  },
];

export const COMING_SOON_MOVIES: Movie[] = [
  {
    id: "cs-1",
    title: "Ancient Village",
    year: 2026,
    rating: 0,
    posterUrl: "/movie-pic/images (2).jpg",
  },
  {
    id: "cs-2",
    title: "Missing Body",
    year: 2026,
    rating: 0,
    posterUrl: "/movie-pic/images (3).jpg",
  },
  {
    id: "cs-3",
    title: "The Offspring",
    year: 2025,
    rating: 0,
    posterUrl: "/movie-pic/images (1).jpg",
  },
];
