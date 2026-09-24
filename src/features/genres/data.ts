import { Genre } from "./types";

export const INITIAL_GENRES: Genre[] = [
  {
    id: "action",
    title: "Action",
    count: 6,
    icon: "⚡",
    badgeBg:
      "bg-amber-100 border border-amber-200 dark:bg-amber-950/40 dark:border-amber-800/40",
    badgeText: "text-amber-700 dark:text-amber-400",
    countColor: "text-rose-600 dark:text-rose-500",
    films: [
      {
        id: "1",
        title: "Shadow Protocol",
        year: 2024,
        rating: 8.1,
        posterUrl:
          "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
      },
      {
        id: "2",
        title: "Apex Predator",
        year: 2024,
        rating: 7.4,
        posterUrl:
          "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80",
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
        id: "3",
        title: "Lost Horizon",
        year: 2023,
        rating: 8.5,
        posterUrl:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
      },
    ],
  },
  {
    id: "animation",
    title: "Animation",
    count: 0,
    icon: "✨",
    badgeBg:
      "bg-emerald-100 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800/40",
    badgeText: "text-emerald-700 dark:text-emerald-400",
    countColor: "text-emerald-700 dark:text-emerald-500",
    films: [],
  },
  {
    id: "comedy",
    title: "Comedy",
    count: 0,
    icon: "😁",
    badgeBg:
      "bg-yellow-100 border border-yellow-200 dark:bg-yellow-950/40 dark:border-yellow-800/40",
    badgeText: "text-yellow-700 dark:text-yellow-400",
    countColor: "text-yellow-700 dark:text-yellow-500",
    films: [],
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
    films: [],
  },
  {
    id: "drama",
    title: "Drama",
    count: 8,
    icon: "🎭",
    badgeBg:
      "bg-blue-100 border border-blue-200 dark:bg-blue-950/40 dark:border-blue-800/40",
    badgeText: "text-blue-700 dark:text-blue-400",
    countColor: "text-blue-700 dark:text-blue-500",
    films: [],
  },
  {
    id: "horror",
    title: "Horror",
    count: 2,
    icon: "💀",
    badgeBg:
      "bg-rose-100 border border-rose-200 dark:bg-rose-950/40 dark:border-rose-800/40",
    badgeText: "text-rose-700 dark:text-rose-400",
    countColor: "text-rose-700 dark:text-rose-500",
    films: [],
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
    films: [],
  },
  {
    id: "sci-fi",
    title: "Sci-Fi",
    count: 5,
    icon: "🚀",
    badgeBg:
      "bg-cyan-100 border border-cyan-200 dark:bg-cyan-950/40 dark:border-cyan-800/40",
    badgeText: "text-cyan-700 dark:text-cyan-400",
    countColor: "text-cyan-700 dark:text-cyan-400",
    films: [],
  },
  {
    id: "thriller",
    title: "Thriller",
    count: 7,
    icon: "🕵️",
    badgeBg:
      "bg-orange-100 border border-orange-200 dark:bg-orange-950/40 dark:border-orange-800/40",
    badgeText: "text-orange-700 dark:text-orange-400",
    countColor: "text-amber-700 dark:text-amber-600",
    films: [],
  },
];
