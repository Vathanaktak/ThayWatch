"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { clearStoredUser, getStoredUser } from "@/features/auth/hooks/useLogin";
import {
  Bookmark,
  Check,
  ChevronRight,
  Clock,
  Edit3,
  Eye,
  Film,
  Filter,
  Heart,
  LogOut,
  Plus,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  User,
  X,
} from "lucide-react";

import { movieFormSchema, profileFormSchema } from "../schema";
import type {
  AddMovieFormValues,
  MovieCategory,
  MoviesState,
  Profile,
  ProfileMovie,
  ProfileReview,
  ProfileTab,
} from "../types";
import { INITIAL_PROFILE, SAMPLE_MOVIES } from "../mock-up-data";
import { EmptyState } from "./EmptyState";
import { MovieCard } from "./MovieCard";

export function UserProfileDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE);
  const [movies, setMovies] = useState<MoviesState>(SAMPLE_MOVIES);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddMovieModalOpen, setIsAddMovieModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) {
      setProfile((prev) => ({
        ...prev,
        name: stored.name,
        email: stored.email,
        avatar: stored.avatar,
      }));
    }
  }, []);

  const handleSignOut = () => {
    clearStoredUser();
    showToast("Signed out successfully");
    setTimeout(() => {
      router.push("/");
    }, 200);
  };

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3000);
  };

  const removeMovie = (category: MovieCategory, id: number) => {
    setMovies((prev) => ({
      ...prev,
      [category]: prev[category].filter((movie) => movie.id !== id),
    }));
    showToast("Item removed successfully");
  };

  const addMovie = (newMovie: AddMovieFormValues, category: MovieCategory) => {
    const movieObj: ProfileMovie = {
      id: Date.now(),
      title: newMovie.title,
      year: Number.parseInt(newMovie.year, 10) || 2024,
      rating: Number.parseFloat(newMovie.rating) || 8.0,
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400",
      genre: newMovie.genre || "Drama",
      watchedDate: "Just now",
    };

    setMovies((prev) => ({
      ...prev,
      [category]: [movieObj, ...prev[category]],
    }));
    showToast(`Added to ${category}!`);
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${
        isDark ? "bg-[#0b0b10] text-gray-100" : "bg-slate-50 text-slate-800"
      }`}
    >
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            isDark ? "bg-amber-600" : "bg-amber-300"
          }`}
        />
        <div
          className={`absolute top-1/3 -right-40 w-96 h-96 rounded-full blur-3xl opacity-15 ${
            isDark ? "bg-purple-800" : "bg-purple-300"
          }`}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeaderHero
          isDark={isDark}
          profile={profile}
          counts={{
            favorites: movies.favorites.length,
            watchlist: movies.watchlist.length,
            watched: movies.history.length,
          }}
          onEditClick={() => setIsEditModalOpen(true)}
          onSignOut={handleSignOut}
        />

        <TabNavigation
          isDark={isDark}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "Overview" && (
                <OverviewTab
                  isDark={isDark}
                  movies={movies}
                  profile={profile}
                  onAddClick={() => setIsAddMovieModalOpen(true)}
                  onRemoveMovie={removeMovie}
                />
              )}

              {activeTab === "Favorites" && (
                <MovieGridTab
                  isDark={isDark}
                  title="Favorite Movies"
                  items={movies.favorites}
                  category="favorites"
                  onRemove={removeMovie}
                  onAddClick={() => setIsAddMovieModalOpen(true)}
                  icon={<Heart className="w-5 h-5 text-red-500 fill-red-500" />}
                />
              )}

              {activeTab === "Watchlist" && (
                <MovieGridTab
                  isDark={isDark}
                  title="Your Watchlist"
                  items={movies.watchlist}
                  category="watchlist"
                  onRemove={removeMovie}
                  onAddClick={() => setIsAddMovieModalOpen(true)}
                  icon={
                    <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
                  }
                />
              )}

              {activeTab === "Watch History" && (
                <MovieGridTab
                  isDark={isDark}
                  title="Films Watched"
                  items={movies.history}
                  category="history"
                  onRemove={removeMovie}
                  onAddClick={() => setIsAddMovieModalOpen(true)}
                  icon={<Film className="w-5 h-5 text-emerald-500" />}
                />
              )}

              {activeTab === "My Reviews" && (
                <ReviewsTab isDark={isDark} reviews={movies.reviews} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {isEditModalOpen && (
          <EditProfileModal
            isDark={isDark}
            profile={profile}
            onClose={() => setIsEditModalOpen(false)}
            onSave={(updated) => {
              setProfile(updated);
              setIsEditModalOpen(false);
              showToast("Profile updated successfully!");
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAddMovieModalOpen && (
          <AddMovieModal
            isDark={isDark}
            onClose={() => setIsAddMovieModalOpen(false)}
            onAdd={(movieData, category) => {
              addMovie(movieData, category);
              setIsAddMovieModalOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border ${
              isDark
                ? "bg-[#181824] border-amber-500/30 text-gray-100"
                : "bg-slate-900 border-slate-700 text-white"
            }`}
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeaderHero({
  isDark,
  profile,
  counts,
  onEditClick,
  onSignOut,
}: {
  isDark: boolean;
  profile: Profile;
  counts: { favorites: number; watchlist: number; watched: number };
  onEditClick: () => void;
  onSignOut: () => void;
}) {
  return (
    <div
      className={`p-6 sm:p-8 rounded-3xl border transition-colors mb-8 shadow-xl relative overflow-hidden ${
        isDark
          ? "bg-[#13131c] border-[#1f1f2e]"
          : "bg-white border-slate-200/80 shadow-slate-200/50"
      }`}
    >
      <div
        className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 ${
          isDark ? "bg-amber-500/5" : "bg-amber-500/10"
        }`}
      />

      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 relative z-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="relative group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden ring-4 ring-amber-500/20 shadow-2xl bg-gray-800">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span
              className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-4 border-[#13131c] rounded-full shadow-md"
              title="Online now"
            />
          </div>

          <div className="flex flex-col justify-center space-y-2">
            <div>
              <h1
                className={`text-3xl sm:text-4xl font-serif font-bold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {profile.name}
              </h1>
              <p
                className={`text-sm font-medium ${isDark ? "text-gray-400" : "text-slate-500"}`}
              >
                {profile.email}
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-4 pt-2">
              <span
                className={`text-sm font-semibold ${isDark ? "text-gray-300" : "text-slate-600"}`}
              >
                <strong className="text-amber-500 font-bold">
                  {counts.favorites}
                </strong>{" "}
                Favorites
              </span>
              <span
                className={`text-xs ${isDark ? "text-gray-600" : "text-slate-300"}`}
              >
                •
              </span>
              <span
                className={`text-sm font-semibold ${isDark ? "text-gray-300" : "text-slate-600"}`}
              >
                <strong className="text-amber-500 font-bold">
                  {counts.watchlist}
                </strong>{" "}
                Watchlist
              </span>
              <span
                className={`text-xs ${isDark ? "text-gray-600" : "text-slate-300"}`}
              >
                •
              </span>
              <span
                className={`text-sm font-semibold ${isDark ? "text-gray-300" : "text-slate-600"}`}
              >
                <strong className="text-amber-500 font-bold">
                  {counts.watched}
                </strong>{" "}
                Watched
              </span>
            </div>

            <p
              className={`text-xs sm:text-sm max-w-md line-clamp-2 pt-1 ${isDark ? "text-gray-400" : "text-slate-500"}`}
            >
              {profile.bio}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-end border-t sm:border-t-0 pt-4 sm:pt-0 border-gray-800">
          <button
            onClick={onEditClick}
            className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 border shadow-sm ${
              isDark
                ? "bg-[#1c1c28] border-gray-700/60 text-gray-200 hover:bg-gray-800 hover:border-gray-600"
                : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Edit3 className="w-4 h-4 text-amber-500" />
            <span>Edit Profile</span>
          </button>

          <button
            onClick={onSignOut}
            className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 border shadow-sm ${
              isDark
                ? "bg-red-950/40 border-red-900/40 text-red-300 hover:bg-red-900/60"
                : "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
            }`}
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function TabNavigation({
  isDark,
  activeTab,
  setActiveTab,
}: {
  isDark: boolean;
  activeTab: ProfileTab;
  setActiveTab: (tab: ProfileTab) => void;
}) {
  const tabs: ProfileTab[] = [
    "Overview",
    "Favorites",
    "Watchlist",
    "Watch History",
    "My Reviews",
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-gray-800/40">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
              isActive
                ? isDark
                  ? "bg-transparent text-amber-400 border-2 border-[#d97706] shadow-lg shadow-amber-500/10"
                  : "bg-amber-500 text-white border-2 border-amber-600 shadow-md"
                : isDark
                  ? "text-gray-400 hover:text-gray-200 hover:bg-[#151522]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

function OverviewTab({
  isDark,
  movies,
  profile,
  onAddClick,
  onRemoveMovie,
}: {
  isDark: boolean;
  movies: MoviesState;
  profile: Profile;
  onAddClick: () => void;
  onRemoveMovie: (category: MovieCategory, id: number) => void;
}) {
  const stats = [
    {
      id: 1,
      title: "Favorite Movies",
      count: movies.favorites.length,
      color: "text-red-500",
      emoji: "❤️",
      icon: <Heart className="w-6 h-6 text-red-500 fill-red-500" />,
      bgGradient: "from-red-500/10 to-transparent",
    },
    {
      id: 2,
      title: "In Watchlist",
      count: movies.watchlist.length,
      color: "text-amber-400",
      emoji: "🎟️",
      icon: <Bookmark className="w-6 h-6 text-amber-400 fill-amber-400" />,
      bgGradient: "from-amber-500/10 to-transparent",
    },
    {
      id: 3,
      title: "Films Watched",
      count: movies.history.length,
      color: "text-emerald-500",
      emoji: "🎬",
      icon: <Film className="w-6 h-6 text-emerald-500" />,
      bgGradient: "from-emerald-500/10 to-transparent",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            whileHover={{ y: -3 }}
            className={`p-6 rounded-2xl border transition-all duration-200 relative overflow-hidden shadow-lg flex flex-col justify-between ${
              isDark
                ? "bg-[#13131c] border-[#1f1f2e]"
                : "bg-white border-slate-200 shadow-slate-100"
            }`}
          >
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.bgGradient}`}
            />

            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{stat.emoji}</span>
              <div
                className={`p-2 rounded-xl ${isDark ? "bg-[#1b1b28]" : "bg-slate-100"}`}
              >
                {stat.icon}
              </div>
            </div>

            <div>
              <div
                className={`text-4xl font-extrabold tracking-tight mb-1 ${stat.color}`}
              >
                {stat.count}
              </div>
              <div
                className={`text-xs font-semibold uppercase tracking-wider ${isDark ? "text-gray-400" : "text-slate-500"}`}
              >
                {stat.title}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div
        className={`p-6 rounded-2xl border ${isDark ? "bg-[#13131c] border-[#1f1f2e]" : "bg-white border-slate-200"}`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3
              className={`text-lg font-serif font-bold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Recently Added Favorites
            </h3>
            <p
              className={`text-xs ${isDark ? "text-gray-400" : "text-slate-500"}`}
            >
              Quick preview of your top bookmarked titles
            </p>
          </div>

          <button
            onClick={onAddClick}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Movie</span>
          </button>
        </div>

        {movies.favorites.length === 0 ? (
          <EmptyState
            isDark={isDark}
            title="No favorite movies yet"
            message="Click the button above to add your first favorite film."
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {movies.favorites.slice(0, 4).map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isDark={isDark}
                category="favorites"
                onRemove={onRemoveMovie}
              />
            ))}
          </div>
        )}
      </div>

      <div
        className={`p-6 rounded-2xl border ${isDark ? "bg-[#13131c] border-[#1f1f2e]" : "bg-white border-slate-200"}`}
      >
        <h3
          className={`text-lg font-serif font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}
        >
          Cinephile Preferences
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div
            className={`p-3.5 rounded-xl ${isDark ? "bg-[#181826]" : "bg-slate-50"}`}
          >
            <span
              className={`block font-semibold mb-1 ${isDark ? "text-gray-400" : "text-slate-500"}`}
            >
              Favorite Genre
            </span>
            <span
              className={`font-bold ${isDark ? "text-amber-400" : "text-amber-600"}`}
            >
              {profile.favoriteGenre}
            </span>
          </div>
          <div
            className={`p-3.5 rounded-xl ${isDark ? "bg-[#181826]" : "bg-slate-50"}`}
          >
            <span
              className={`block font-semibold mb-1 ${isDark ? "text-gray-400" : "text-slate-500"}`}
            >
              Member Since
            </span>
            <span
              className={`font-bold ${isDark ? "text-gray-200" : "text-slate-800"}`}
            >
              {profile.joinedDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MovieGridTab({
  isDark,
  title,
  items,
  category,
  onRemove,
  onAddClick,
  icon,
}: {
  isDark: boolean;
  title: string;
  items: ProfileMovie[];
  category: MovieCategory;
  onRemove: (category: MovieCategory, id: number) => void;
  onAddClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={`p-6 rounded-2xl border ${isDark ? "bg-[#13131c] border-[#1f1f2e]" : "bg-white border-slate-200"}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {icon}
          <h2
            className={`text-xl font-serif font-bold ${isDark ? "text-white" : "text-slate-900"}`}
          >
            {title} ({items.length})
          </h2>
        </div>

        <button
          onClick={onAddClick}
          className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Item</span>
        </button>
      </div>

      {items.length === 0 ? (
        <EmptyState
          isDark={isDark}
          title="List is Empty"
          message={`You haven't added any movies to your ${title.toLowerCase()} yet.`}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isDark={isDark}
              category={category}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewsTab({
  isDark,
  reviews,
}: {
  isDark: boolean;
  reviews: ProfileReview[];
}) {
  return (
    <div
      className={`p-6 rounded-2xl border ${isDark ? "bg-[#13131c] border-[#1f1f2e]" : "bg-white border-slate-200"}`}
    >
      <h2
        className={`text-xl font-serif font-bold mb-6 ${isDark ? "text-white" : "text-slate-900"}`}
      >
        My Reviews ({reviews.length})
      </h2>

      {reviews.length === 0 ? (
        <EmptyState
          isDark={isDark}
          title="No Reviews Published"
          message="Write your first movie review to see it listed here."
        />
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className={`p-5 rounded-xl border transition-colors ${
                isDark
                  ? "bg-[#181826] border-gray-800"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3
                  className={`font-bold text-base ${isDark ? "text-amber-400" : "text-amber-600"}`}
                >
                  {rev.movieTitle}
                </h3>
                <span
                  className={`text-xs ${isDark ? "text-gray-500" : "text-slate-400"}`}
                >
                  {rev.date}
                </span>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`w-4 h-4 ${
                      index < Math.floor(rev.rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-gray-600"
                    }`}
                  />
                ))}
                <span className="text-xs font-semibold ml-2 text-gray-400">
                  {rev.rating} / 5
                </span>
              </div>

              <p
                className={`text-sm italic leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"}`}
              >
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EditProfileModal({
  isDark,
  profile,
  onClose,
  onSave,
}: {
  isDark: boolean;
  profile: Profile;
  onClose: () => void;
  onSave: (updated: Profile) => void;
}) {
  const [formData, setFormData] = useState<Profile>({ ...profile });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const result = profileFormSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0] ?? "",
        email: fieldErrors.email?.[0] ?? "",
        bio: fieldErrors.bio?.[0] ?? "",
        avatar: fieldErrors.avatar?.[0] ?? "",
        favoriteGenre: fieldErrors.favoriteGenre?.[0] ?? "",
        joinedDate: fieldErrors.joinedDate?.[0] ?? "",
      });
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className={`w-full max-w-lg rounded-3xl border shadow-2xl p-6 sm:p-8 overflow-hidden relative ${
          isDark
            ? "bg-[#141420] border-gray-800 text-white"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-serif font-bold">Edit Profile</h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              isDark
                ? "hover:bg-gray-800 text-gray-400"
                : "hover:bg-slate-100 text-slate-500"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
              Avatar Image URL
            </label>
            <input
              type="text"
              value={formData.avatar}
              onChange={(event) =>
                setFormData({ ...formData, avatar: event.target.value })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                isDark
                  ? "bg-[#1b1b2a] border-gray-700 text-white focus:border-amber-500"
                  : "bg-slate-50 border-slate-300 text-slate-900 focus:border-amber-600"
              }`}
            />
            {errors.avatar && (
              <p className="text-red-500 text-xs mt-1">{errors.avatar}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(event) =>
                setFormData({ ...formData, name: event.target.value })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                errors.name
                  ? "border-red-500"
                  : isDark
                    ? "bg-[#1b1b2a] border-gray-700 focus:border-amber-500"
                    : "bg-slate-50 border-slate-300 focus:border-amber-600"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(event) =>
                setFormData({ ...formData, email: event.target.value })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                errors.email
                  ? "border-red-500"
                  : isDark
                    ? "bg-[#1b1b2a] border-gray-700 focus:border-amber-500"
                    : "bg-slate-50 border-slate-300 focus:border-amber-600"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
              Favorite Genre
            </label>
            <select
              value={formData.favoriteGenre}
              onChange={(event) =>
                setFormData({ ...formData, favoriteGenre: event.target.value })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                isDark
                  ? "bg-[#1b1b2a] border-gray-700 text-white focus:border-amber-500"
                  : "bg-slate-50 border-slate-300 text-slate-900 focus:border-amber-600"
              }`}
            >
              <option value="Sci-Fi & Thriller">Sci-Fi & Thriller</option>
              <option value="Drama & Romance">Drama & Romance</option>
              <option value="Action & Adventure">Action & Adventure</option>
              <option value="Horror & Mystery">Horror & Mystery</option>
              <option value="Comedy & Animation">Comedy & Animation</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
              Biography
            </label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(event) =>
                setFormData({ ...formData, bio: event.target.value })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors resize-none ${
                errors.bio
                  ? "border-red-500"
                  : isDark
                    ? "bg-[#1b1b2a] border-gray-700 focus:border-amber-500"
                    : "bg-slate-50 border-slate-300 focus:border-amber-600"
              }`}
            />
            {errors.bio && (
              <p className="text-red-500 text-xs mt-1">{errors.bio}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                isDark
                  ? "hover:bg-gray-800 text-gray-400"
                  : "hover:bg-slate-200 text-slate-600"
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow-lg shadow-amber-600/20 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function AddMovieModal({
  isDark,
  onClose,
  onAdd,
}: {
  isDark: boolean;
  onClose: () => void;
  onAdd: (movieData: AddMovieFormValues, category: MovieCategory) => void;
}) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("2024");
  const [rating, setRating] = useState("8.5");
  const [category, setCategory] = useState<MovieCategory>("favorites");
  const [genre, setGenre] = useState("Sci-Fi");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = movieFormSchema.safeParse({ title, year, rating, genre });
    if (!result.success) return;
    onAdd({ title, year, rating, genre }, category);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`w-full max-w-md rounded-3xl border shadow-2xl p-6 relative ${
          isDark
            ? "bg-[#141420] border-gray-800 text-white"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-serif font-bold">Add New Film</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1 opacity-80">
              Target List
            </label>
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as MovieCategory)
              }
              className={`w-full px-3 py-2 rounded-xl border text-sm ${
                isDark
                  ? "bg-[#1b1b2a] border-gray-700"
                  : "bg-slate-50 border-slate-300"
              }`}
            >
              <option value="favorites">Favorites</option>
              <option value="watchlist">Watchlist</option>
              <option value="history">Watch History</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1 opacity-80">
              Movie Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Interstellar"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={`w-full px-3 py-2 rounded-xl border text-sm ${
                isDark
                  ? "bg-[#1b1b2a] border-gray-700"
                  : "bg-slate-50 border-slate-300"
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">
                Release Year
              </label>
              <input
                type="number"
                value={year}
                onChange={(event) => setYear(event.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-sm ${
                  isDark
                    ? "bg-[#1b1b2a] border-gray-700"
                    : "bg-slate-50 border-slate-300"
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">
                Rating (0-10)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={rating}
                onChange={(event) => setRating(event.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-sm ${
                  isDark
                    ? "bg-[#1b1b2a] border-gray-700"
                    : "bg-slate-50 border-slate-300"
                }`}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold hover:bg-amber-500"
            >
              Add Item
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default UserProfileDashboard;
