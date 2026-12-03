import { Genre } from "./types";

export const INITIAL_GENRES: Genre[] = [
  {
    id: "action",
    title: "Action",
    count: 3,
    icon: "⚡",
    badgeBg:
      "bg-amber-100 border border-amber-200 dark:bg-amber-950/40 dark:border-amber-800/40",
    badgeText: "text-amber-700 dark:text-amber-400",
    countColor: "text-rose-600 dark:text-rose-500",
    films: [
      {
        id: "act-1",
        title: "Shadow Protocol",
        year: 2024,
        rating: 8.1,
        posterUrl:
          "/movie-pic/Crofilm.jpg",
      },
      {
        id: "act-2",
        title: "Apex Predator",
        year: 2024,
        rating: 7.4,
        posterUrl:
          "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
      },
      {
        id: "act-3",
        title: "The Neon Meridian",
        year: 2024,
        rating: 7.9,
        posterUrl:
          "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
      },
    ],
  },
  {
    id: "adventure",
    title: "Adventure",
    count: 3,
    icon: "🗺️",
    badgeBg:
      "bg-sky-100 border border-sky-200 dark:bg-sky-950/40 dark:border-sky-800/40",
    badgeText: "text-sky-700 dark:text-sky-400",
    countColor: "text-amber-700 dark:text-amber-500",
    films: [
      {
        id: "adv-1",
        title: "Lost Horizon",
        year: 2023,
        rating: 8.5,
        posterUrl:
          "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
      },
      {
        id: "adv-2",
        title: "Realm of Giants",
        year: 2024,
        rating: 7.8,
        posterUrl:
          "/movie-pic/photo_2024-05-21 18_01_22.avif",
      },
      {
        id: "adv-3",
        title: "The Forgotten Island",
        year: 2022,
        rating: 8.0,
        posterUrl:
          "/movie-pic/images.jpg",
      },
    ],
  },
  {
    id: "animation",
    title: "Animation",
    count: 3,
    icon: "✨",
    badgeBg:
      "bg-emerald-100 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800/40",
    badgeText: "text-emerald-700 dark:text-emerald-400",
    countColor: "text-emerald-700 dark:text-emerald-500",
    films: [
      {
        id: "ani-1",
        title: "Spirited Tales",
        year: 2023,
        rating: 8.8,
        posterUrl:
          "/movie-pic/images (1).jpg",
      },
      {
        id: "ani-2",
        title: "Neon Cyberia",
        year: 2024,
        rating: 8.2,
        posterUrl:
          "/movie-pic/images (2).jpg",
      },
      {
        id: "ani-3",
        title: "The Little Dreamer",
        year: 2023,
        rating: 8.0,
        posterUrl:
          "/movie-pic/images (3).jpg",
      },
    ],
  },
  {
    id: "comedy",
    title: "Comedy",
    count: 3,
    icon: "😁",
    badgeBg:
      "bg-yellow-100 border border-yellow-200 dark:bg-yellow-950/40 dark:border-yellow-800/40",
    badgeText: "text-yellow-700 dark:text-yellow-400",
    countColor: "text-yellow-700 dark:text-yellow-500",
    films: [
      {
        id: "com-1",
        title: "Laughing Gas",
        year: 2024,
        rating: 7.6,
        posterUrl:
          "/movie-pic/e8798a_22d5862ea7824ae0ac17770eb85ffe71~mv2.avif",
      },
      {
        id: "com-2",
        title: "The Great Heist",
        year: 2023,
        rating: 7.8,
        posterUrl:
          "/movie-pic/b37c149afd8a46f569923e734bbe9ad1.jpg",
      },
      {
        id: "com-3",
        title: "Chaos Theory",
        year: 2024,
        rating: 7.4,
        posterUrl:
          "/movie-pic/Crofilm.jpg",
      },
    ],
  },
  {
    id: "crime",
    title: "Crime",
    count: 3,
    icon: "🔍",
    badgeBg:
      "bg-violet-100 border border-violet-200 dark:bg-violet-950/40 dark:border-violet-800/40",
    badgeText: "text-violet-700 dark:text-violet-400",
    countColor: "text-violet-700 dark:text-violet-400",
    films: [
      {
        id: "crm-1",
        title: "Fracture Point",
        year: 2023,
        rating: 8.3,
        posterUrl:
          "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
      },
      {
        id: "crm-2",
        title: "Midnight Syndicate",
        year: 2024,
        rating: 7.9,
        posterUrl:
          "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
      },
      {
        id: "crm-3",
        title: "Silent Witness",
        year: 2022,
        rating: 8.1,
        posterUrl:
          "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
      },
    ],
  },
  {
    id: "drama",
    title: "Drama",
    count: 3,
    icon: "🎭",
    badgeBg:
      "bg-blue-100 border border-blue-200 dark:bg-blue-950/40 dark:border-blue-800/40",
    badgeText: "text-blue-700 dark:text-blue-400",
    countColor: "text-blue-700 dark:text-blue-500",
    films: [
      {
        id: "drm-1",
        title: "The Glass Garden",
        year: 2022,
        rating: 8.5,
        posterUrl:
          "/movie-pic/photo_2024-05-21 18_01_22.avif",
      },
      {
        id: "drm-2",
        title: "Silent Resonance",
        year: 2023,
        rating: 8.2,
        posterUrl:
          "/movie-pic/images.jpg",
      },
      {
        id: "drm-3",
        title: "A Winter's Tale",
        year: 2024,
        rating: 7.9,
        posterUrl:
          "/movie-pic/images (1).jpg",
      },
    ],
  },
  {
    id: "horror",
    title: "Horror",
    count: 3,
    icon: "💀",
    badgeBg:
      "bg-rose-100 border border-rose-200 dark:bg-rose-950/40 dark:border-rose-800/40",
    badgeText: "text-rose-700 dark:text-rose-400",
    countColor: "text-rose-700 dark:text-rose-500",
    films: [
      {
        id: "hor-1",
        title: "Hollow Whisper",
        year: 2024,
        rating: 7.5,
        posterUrl:
          "/movie-pic/images (2).jpg",
      },
      {
        id: "hor-2",
        title: "Dark Entity",
        year: 2023,
        rating: 7.1,
        posterUrl:
          "/movie-pic/images (3).jpg",
      },
      {
        id: "hor-3",
        title: "The Blood Moon",
        year: 2024,
        rating: 7.8,
        posterUrl:
          "/movie-pic/e8798a_22d5862ea7824ae0ac17770eb85ffe71~mv2.avif",
      },
    ],
  },
  {
    id: "romance",
    title: "Romance",
    count: 3,
    icon: "❤️",
    badgeBg:
      "bg-pink-100 border border-pink-200 dark:bg-pink-950/40 dark:border-pink-800/40",
    badgeText: "text-pink-700 dark:text-pink-400",
    countColor: "text-rose-600 dark:text-rose-400",
    films: [
      {
        id: "rom-1",
        title: "Eternal Sunlight",
        year: 2023,
        rating: 8.3,
        posterUrl:
          "/movie-pic/b37c149afd8a46f569923e734bbe9ad1.jpg",
      },
      {
        id: "rom-2",
        title: "Paris in Rain",
        year: 2024,
        rating: 7.6,
        posterUrl:
          "/movie-pic/Crofilm.jpg",
      },
      {
        id: "rom-3",
        title: "Whispers of Autumn",
        year: 2022,
        rating: 8.0,
        posterUrl:
          "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
      },
    ],
  },
  {
    id: "sci-fi",
    title: "Sci-Fi",
    count: 3,
    icon: "🚀",
    badgeBg:
      "bg-cyan-100 border border-cyan-200 dark:bg-cyan-950/40 dark:border-cyan-800/40",
    badgeText: "text-cyan-700 dark:text-cyan-400",
    countColor: "text-cyan-700 dark:text-cyan-400",
    films: [
      {
        id: "sci-1",
        title: "Stellar Requiem",
        year: 2024,
        rating: 8.7,
        posterUrl:
          "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
      },
      {
        id: "sci-2",
        title: "Quantum Fracture",
        year: 2023,
        rating: 8.2,
        posterUrl:
          "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
      },
      {
        id: "sci-3",
        title: "Solaris Edge",
        year: 2024,
        rating: 7.6,
        posterUrl:
          "/movie-pic/photo_2024-05-21 18_01_22.avif",
      },
    ],
  },
  {
    id: "thriller",
    title: "Thriller",
    count: 3,
    icon: "🕵️",
    badgeBg:
      "bg-orange-100 border border-orange-200 dark:bg-orange-950/40 dark:border-orange-800/40",
    badgeText: "text-orange-700 dark:text-orange-400",
    countColor: "text-amber-700 dark:text-amber-600",
    films: [
      {
        id: "thr-1",
        title: "Crimson Harbinger",
        year: 2024,
        rating: 8.4,
        posterUrl:
          "/movie-pic/images.jpg",
      },
      {
        id: "thr-2",
        title: "Blind Trust",
        year: 2023,
        rating: 7.7,
        posterUrl:
          "/movie-pic/images (1).jpg",
      },
      {
        id: "thr-3",
        title: "Zero Hour",
        year: 2024,
        rating: 8.0,
        posterUrl:
          "/movie-pic/images (2).jpg",
      },
    ],
  },
];
