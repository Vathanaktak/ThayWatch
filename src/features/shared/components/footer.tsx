import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#070709] text-slate-600 dark:text-slate-400 text-xs py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-950 text-sm">
                c
              </div>
              <span className="font-bold text-base text-slate-900 dark:text-white tracking-wide">
                ThayWatch
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-xs leading-relaxed">
              Your cinematic universe. Discover, track, and celebrate great
              films.
            </p>
          </div>

          {/* Links Column 1 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-300">
              Browse
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/home"
                  className="hover:text-amber-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/movies"
                  className="hover:text-amber-500 transition-colors"
                >
                  Movies
                </Link>
              </li>
              <li>
                <Link
                  href="/genres"
                  className="hover:text-amber-500 transition-colors"
                >
                  Genres
                </Link>
              </li>
              <li>
                <Link
                  href="/actors"
                  className="hover:text-amber-500 transition-colors"
                >
                  Actors
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-300">
              Account
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/signin"
                  className="hover:text-amber-500 transition-colors"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-amber-500 transition-colors"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="hover:text-amber-500 transition-colors"
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/watchlist"
                  className="hover:text-amber-500 transition-colors"
                >
                  Watchlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-300">
              More
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/favorites"
                  className="hover:text-amber-500 transition-colors"
                >
                  Favorites
                </Link>
              </li>
              <li>
                <Link
                  href="/history"
                  className="hover:text-amber-500 transition-colors"
                >
                  Watch History
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="hover:text-amber-500 transition-colors"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2024 ThayWatch. All rights reserved.</p>
          <p>Movie data is fictional and for demonstration purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
