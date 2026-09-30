"use client";

import { useState } from "react";
import { ArrowLeft, ThumbsUp } from "lucide-react";
import { MovieDetailHero } from "./MovieDetailHero";
import { MovieCastList } from "./MovieCastList";
import { MovieReviewStats } from "./MovieReviewStats";
import { MovieReviewForm } from "./MovieReviewForm";
import { SimilarMovies } from "./SimilarMovies";
import { MovieDetail } from "../types";
import { ReviewFormValues } from "../schema";

const MOCK_MOVIE_DETAIL: MovieDetail = {
  id: "stellar-requiem",
  title: "Stellar Requiem",
  genres: ["SCI-FI", "DRAMA"],
  rating: 8.7,
  reviewCount: 314,
  year: 2024,
  duration: "2h 32m",
  language: "English",
  director: "Jane Doe",
  synopsis:
    "When a decaying star threatens to collapse an entire solar system, Commander Carter leads humanity's most daring mission across the fabric of spacetime, confronting both the infinite expanse and the limits of human will.",
  posterUrl:
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80",
  backdropUrl:
    "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1200&auto=format&fit=crop&q=80",
  ratingBreakdown: [
    { stars: 5, count: 210 },
    { stars: 4, count: 70 },
    { stars: 3, count: 20 },
    { stars: 2, count: 10 },
    { stars: 1, count: 4 },
  ],
  cast: [
    {
      id: "1",
      name: "Michael Hathaway",
      role: "Commander Carter",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
    },
    {
      id: "2",
      name: "Elena Ross",
      role: "Dr. Tahlia Vance",
      avatarUrl:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200",
    },
    {
      id: "3",
      name: "Marcus Garfield",
      role: "Agent Hayes",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    },
    {
      id: "4",
      name: "Sophia Schmidt",
      role: "Emily Carter",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    },
    {
      id: "5",
      name: "Aarav Patel",
      role: "Pilot Thorne",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    },
    {
      id: "6",
      name: "Fiona Mitchell",
      role: "Station AI voice",
      avatarUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    },
  ],
  reviews: [
    {
      id: "r1",
      author: "CinephileMaya",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
      rating: 5,
      date: "Oct 18, 2024",
      comment:
        "An absolute masterpiece of modern sci-fi. The cinematography is breathtaking, and the performances carry genuine emotion throughout the entire cast.",
      likes: 1250,
    },
    {
      id: "r2",
      author: "FilmBuff99",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      rating: 4.8,
      date: "Oct 19, 2024",
      comment:
        "Visually stunning with a deeply emotional narrative. The third act is particularly powerful — easily one of the year's best.",
      likes: 870,
    },
    {
      id: "r3",
      author: "CritiqueWatcher",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      rating: 4.5,
      date: "Oct 20, 2024",
      comment:
        "Great performances carry a somewhat predictable story. Still absolutely worth watching for the visual craftsmanship on display.",
      likes: 512,
    },
  ],
  similarMovies: [
    {
      id: "s1",
      title: "Kobe's Collapse",
      year: 2024,
      rating: 7.2,
      posterUrl:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400",
    },
    {
      id: "s2",
      title: "The Wandering Moon",
      year: 2023,
      rating: 8.1,
      posterUrl:
        "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=400",
    },
    {
      id: "s3",
      title: "Dark Horizon",
      year: 2021,
      rating: 7.8,
      posterUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    },
    {
      id: "s4",
      title: "Shadows in Panthera",
      year: 2022,
      rating: 8.3,
      posterUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    },
    {
      id: "s5",
      title: "Midnight Resonance",
      year: 2024,
      rating: 7.6,
      posterUrl:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    },
    {
      id: "s6",
      title: "The Last Orbit",
      year: 2020,
      rating: 6.9,
      posterUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    },
  ],
};

export default function MovieDetailPage({
  initialMovie = MOCK_MOVIE_DETAIL,
  onBack,
}: {
  initialMovie?: MovieDetail;
  onBack?: () => void;
}) {
  const [movie, setMovie] = useState<MovieDetail>(initialMovie);
  const [isWatchlisted, setIsWatchlisted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleAddReview = (data: ReviewFormValues) => {
    const newReview = {
      id: `r-${Date.now()}`,
      author: "You",
      avatarUrl:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
      rating: data.rating,
      date: "Just now",
      comment: data.comment,
      likes: 0,
    };

    setMovie((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
      reviewCount: prev.reviewCount + 1,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090b10] text-slate-900 dark:text-slate-100 transition-colors duration-300 p-4 sm:p-8 space-y-10">
      {/* Top Controls Header */}
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => onBack?.()}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-amber-400 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      <main className="max-w-7xl mx-auto space-y-10">
        {/* Hero Section */}
        <MovieDetailHero
          movie={movie}
          isWatchlisted={isWatchlisted}
          isLiked={isLiked}
          onToggleWatchlist={() => setIsWatchlisted((prev) => !prev)}
          onToggleLike={() => setIsLiked((prev) => !prev)}
        />

        {/* Cast Section */}
        <MovieCastList cast={movie.cast} />

        {/* Reviews Section */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-amber-500 rounded-full" /> Reviews
          </h2>

          <MovieReviewStats
            overallRating={movie.rating}
            totalReviews={movie.reviewCount}
            breakdown={movie.ratingBreakdown}
          />

          <MovieReviewForm onSubmitReview={handleAddReview} />

          {/* User Review List */}
          <div className="space-y-3">
            {movie.reviews.map((review) => (
              <div
                key={review.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatarUrl}
                      alt={review.author}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {review.author}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        {review.date}
                      </p>
                    </div>
                  </div>

                  <span className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg">
                    ★ {review.rating}
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {review.comment}
                </p>

                <div className="flex items-center gap-1 text-[11px] text-slate-400 pt-1">
                  <ThumbsUp className="w-3 h-3" />
                  <span>{review.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Similar Movies */}
        <SimilarMovies movies={movie.similarMovies} />
      </main>
    </div>
  );
}
