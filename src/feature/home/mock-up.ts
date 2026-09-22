import {Movie} from "./type";

export const HERO_MOVIE: Movie = {
  id: "hero-1",
  title: "Shadow Protocol",
  year: 2024,
  duration: "2h 11m",
  rating: 8.1,
  genres: ["Thriller", "Action"],
  synopsis:
    "A former intelligence operative uncovers a global conspiracy that reaches the highest levels of power. With every ally suspect, she must navigate a world of shadows where trust is the most lethal weapon.",
  posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop",
  backdropUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop",
};

export const TRENDING_MOVIES: Movie[] = [
  {
    id: "m-1",
    title: "Stellar Requiem",
    year: 2024,
    rating: 8.7,
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "m-2",
    title: "Shadow Protocol",
    year: 2024,
    rating: 8.1,
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "m-3",
    title: "The Neon Meridian",
    year: 2024,
    rating: 7.9,
    posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "m-4",
    title: "Crimson Harbinger",
    year: 2024,
    rating: 8.4,
    posterUrl: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "m-5",
    title: "Quantum Fracture",
    year: 2023,
    rating: 8.2,
    posterUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "m-6",
    title: "Viper's Nest",
    year: 2024,
    rating: 7.3,
    posterUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "m-7",
    title: "Apex Predator",
    year: 2024,
    rating: 7.4,
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop",
  },
];


export const TOP_RATED_MOVIES: Movie[] = [
  { id: "tr-1", title: "Stellar Requiem", year: 2024, rating: 8.7, posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" },
  { id: "tr-2", title: "Crimson Harbinger", year: 2024, rating: 8.4, posterUrl: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop" },
  { id: "tr-3", title: "The Wandering Glass", year: 2023, rating: 7.9, posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop" },
  { id: "tr-4", title: "Dark Meridian", year: 2023, rating: 7.8, posterUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" },
  { id: "tr-5", title: "Quantum Fracture", year: 2023, rating: 8.2, posterUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" },
  { id: "tr-6", title: "Fracture Point", year: 2023, rating: 8.5, posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop" },
  { id: "tr-7", title: "The Glass Garden", year: 2023, rating: 8.5, posterUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop" },
];

export const COMING_SOON_MOVIES: Movie[] = [
  { id: "cs-1", title: "Aether", year: 2025, rating: 0, posterUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600&auto=format&fit=crop" },
  { id: "cs-2", title: "Cascade", year: 2025, rating: 0, posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop" },
  { id: "cs-3", title: "Solstice", year: 2025, rating: 0, posterUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" },
];