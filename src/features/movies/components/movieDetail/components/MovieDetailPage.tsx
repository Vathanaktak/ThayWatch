"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, ThumbsUp } from "lucide-react";
import { MovieDetailHero } from "./MovieDetailHero";
import { MovieCastList } from "./MovieCastList";
import { MovieReviewStats } from "./MovieReviewStats";
import { MovieReviewForm } from "./MovieReviewForm";
import { SimilarMovies } from "./SimilarMovies";
import { MovieDetail } from "../types";
import { ReviewFormValues } from "../schema";

const MOCK_MOVIE_DETAIL: MovieDetail = {
  id: "the-crocodile",
  title: "The Crocodile",
  genres: ["ACTION", "HORROR"],
  rating: 8.5,
  reviewCount: 314,
  year: 2005,
  duration: "1h 55m",
  language: "Khmer",
  director: "Mao Ayuth",
  synopsis:
    "When a giant man-eating crocodile terrorizes a riverside village in Cambodia, a fearless hunter sets out to track down the beast and protect his family.",
  posterUrl: "/movie-pic/Crofilm.jpg",
  backdropUrl: "/movie-pic/Bormey.2e16d0ba.fill-960x540.jpg",
  ratingBreakdown: [
    { stars: 5, count: 210 },
    { stars: 4, count: 70 },
    { stars: 3, count: 20 },
    { stars: 2, count: 10 },
    { stars: 1, count: 4 },
  ],
  cast: [
    {
      id: "preap-sovath",
      name: "Preap Sovath",
      role: "Lead Hunter",
      avatarUrl:
        "https://4.bp.blogspot.com/-kgOqNG9Inlo/Vg0NZpzv0dI/AAAAAAAAACQ/1WZM0olup_E/s1600/PreapSovath.jpg",
    },
    {
      id: "dy-saveth",
      name: "Dy Saveth",
      role: "Village Elder",
      avatarUrl:
        "https://cdn.angkordatabase.asia/imager/images/publications/a-filmography-of-norodom-sihanouk/20325/dy-saveth-moscow-festival-1969_4e57d52f89dc62001fa3deff5aab68af.jpg",
    },
    {
      id: "tep-rindaro",
      name: "Tep Rindaro",
      role: "River Captain",
      avatarUrl:
        "https://alchetron.com/cdn/tep-rindaro-9f6e5284-c92e-4267-8618-a44e092449a-resize-750.jpeg",
    },
    {
      id: "keo-pich-pisey",
      name: "Keo Pich Pisey",
      role: "Villager",
      avatarUrl:
        "https://ilarge.lisimg.com/image/1141720/740full-keo-pich-pisey.jpg",
    },
    {
      id: "shin-yubin",
      name: "Shin Yubin",
      role: "Lead Actress",
      avatarUrl:
        "https://cdn01.justjared.com/wp-content/uploads/2023/05/yubin-cannes/cambodia-actress-yubin-shin-crutches-barefoot-cannes-red-carpet-04.jpg",
    },
    {
      id: "tharoth-sam",
      name: "Tharoth Sam",
      role: "Action Lead",
      avatarUrl:
        "https://actor.b-cdn.net/original/5W0dqcNmIhNB4L9R2ECN2Q69QD6.jpg",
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
      title: "The Night Curse of Reatrei",
      year: 2024,
      rating: 8.6,
      posterUrl: "/movie-pic/The_Night_Curse_of_Reatrei.jpeg",
    },
    {
      id: "s2",
      title: "AMA",
      year: 2025,
      rating: 8.9,
      posterUrl: "/movie-pic/MV5BNjk3YzQzOTktM2FmYy00ODA3LTg3YzktNDkzYjY0NzdhNzdlXkEyXkFqcGc@._V1_.jpg",
    },
    {
      id: "s3",
      title: "Where's My Head?",
      year: 2024,
      rating: 8.4,
      posterUrl: "/movie-pic/photo_2024-05-21 18_01_22.avif",
    },
    {
      id: "s4",
      title: "Tum Teav",
      year: 2003,
      rating: 8.8,
      posterUrl: "/movie-pic/images.jpg",
    },
    {
      id: "s5",
      title: "The Offspring",
      year: 2025,
      rating: 8.3,
      posterUrl: "/movie-pic/images (1).jpg",
    },
    {
      id: "s6",
      title: "Ancient Village",
      year: 2026,
      rating: 8.2,
      posterUrl: "/movie-pic/images (2).jpg",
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

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{ id: string; title: string }> = raw
        ? JSON.parse(raw)
        : [];
      setIsWatchlisted(
        list.some((m) => m.id === movie.id || m.title === movie.title),
      );
    } catch {
      setIsWatchlisted(false);
    }
  }, [movie.id, movie.title]);

  const handleToggleWatchlist = () => {
    try {
      const raw = localStorage.getItem("ThayWatch_watchlist");
      const list: Array<{
        id: string;
        title: string;
        year?: number;
        rating?: number;
        genre?: string;
        posterUrl?: string;
        overview?: string;
        director?: string;
      }> = raw ? JSON.parse(raw) : [];

      const exists = list.some(
        (m) => m.id === movie.id || m.title === movie.title,
      );
      const updated = exists
        ? list.filter((m) => m.id !== movie.id && m.title !== movie.title)
        : [
            ...list,
            {
              id: movie.id,
              title: movie.title,
              year: movie.year,
              rating: movie.rating,
              genre: movie.genres[0] || "Film",
              posterUrl: movie.posterUrl,
              overview: movie.synopsis,
              director: movie.director,
            },
          ];

      setIsWatchlisted(!exists);
      localStorage.setItem("ThayWatch_watchlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new Event("ThayWatch-session-changed"));
    } catch {}
  };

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
          onToggleWatchlist={handleToggleWatchlist}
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
