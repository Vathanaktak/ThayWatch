# ThayWatch (`movie-app`)

**ThayWatch** is a modern movie & series discovery, trailer preview, and watchlist web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

This document serves as both the project README and an architectural reference so developers and AI assistants can quickly understand the codebase structure, routing, state conventions, and data flow.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | Next.js `16.3.5` (App Router, `reactCompiler: true` enabled in `next.config.ts`) |
| **UI Library** | React `19.2.8` & React DOM `19.2.8` |
| **Language** | TypeScript `5` (`strict: true`, path alias `@/*` -> `./src/*`) |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/postcss`, class-based `.dark` variant in `src/app/globals.css`) |
| **Typography** | `Geist` / `Geist_Mono` (Latin) + `Google_Sans` (`subsets: ["khmer", "latin"]` for Khmer UI) |
| **Animations** | `framer-motion` `^13.4.0` + Browser View Transitions API (circular theme reveal) |
| **Forms & Validation** | `react-hook-form` `^7.88.0`, `zod` `^4.6.5`, `@hookform/resolvers` `^5.9.1` |
| **Icons** | `lucide-react` `^1.47.0` |

> **Important Note for Next.js 16:** See `AGENTS.md` — Next.js 16 introduces updated conventions (e.g., async `params` promises, `LayoutProps<"/">`). Consult `node_modules/next/dist/docs/` before changing framework-level APIs.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Production build & start
npm run build
npm run start

# Run ESLint
npm run lint
```

---

## Project Structure

The project uses a **feature-based architecture** inside `src/`:

```text
movie-app/
├── public/
│   ├── images/                  # Brand logos (logo.svg, logo.jpg, image.png)
│   └── movie-pic/               # Local movie & series poster/backdrop assets
├── src/
│   ├── app/                     # Next.js App Router entrypoints (thin route wrappers)
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx   # Sign-in page (/login)
│   │   │   └── register/page.tsx# Registration page (/register)
│   │   ├── actors/
│   │   │   ├── page.tsx         # Actor directory (/actors)
│   │   │   └── [id]/page.tsx    # Actor detail & filmography (/actors/[id])
│   │   ├── dashboard/page.tsx   # Re-exports root landing page (/dashboard)
│   │   ├── genres/page.tsx      # Browse & manage genres (/genres)
│   │   ├── home/page.tsx        # Main authenticated feed (/home)
│   │   ├── movies/page.tsx      # Full movie catalog + inline detail view (/movies)
│   │   ├── profiles/page.tsx    # User profile dashboard (/profiles)
│   │   ├── watchlist/page.tsx   # Saved watchlist (/watchlist)
│   │   ├── globals.css          # Tailwind v4 setup, theme variables & view transitions
│   │   ├── layout.tsx           # Root layout with global <Navbar /> and <Footer />
│   │   └── page.tsx             # Landing showcase page (/)
│   │
│   ├── components/              # Shared, domain-agnostic UI & layout primitives
│   │   ├── layout/
│   │   │   └── AuthLayout.tsx   # Split/card layout wrapper for auth screens
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── GlowBadge.tsx
│   │       ├── Input.tsx
│   │       ├── LanguageSwitcher.tsx # EN / ខ្មែរ language switch button
│   │       └── ThemeToggle.tsx
│   │
│   ├── i18n/                    # English (en) & Khmer (kh) internationalization
│   │   ├── config.ts            # Locales, storage/cookie keys & metadata
│   │   ├── navigation.ts        # I18nProvider, useTranslations, useI18n & nav re-exports
│   │   ├── request.ts           # Server-side cookie locale & dictionary loader
│   │   └── message/
│   │       ├── en.json          # English UI translations
│   │       └── kh.json          # Khmer (ភាសាខ្មែរ) UI translations
│   │
│   └── features/                # Domain-specific modules (components, hooks, schemas, mock data)
│       ├── actors/              # Actor cards, grid, search, AddActorModal, MOCK_ACTORS (service.ts)
│       ├── auth/                # Login/Register forms, RHF+Zod schemas, useLogin, useRegister
│       ├── dashboard/landing/   # Landing showcase (HeroSection, EpisodeListSection, SelectedFilmsArc, SearchFilterModal, useShowData)
│       ├── genres/              # Genre grid, filter bar, GenreDetailModal, AddGenreModal, AddFilmModal, INITIAL_GENRES
│       ├── home/                # HeroBanner, TrendingSection, MovieSection, WatchModal, mock-up.ts
│       ├── movies/              # Catalog filter hook (useMoviesFilter), pagination, grid, and movieDetail/* sub-feature
│       ├── profiles/            # UserProfileDashboard, profile/movie schemas, mock-up-data.ts
│       ├── shared/              # Global Navbar, Footer, MobileSidebar, SearchModal (Ctrl+K), themeTransition.ts
│       └── watchlist/           # useWatchlist hook, FilterBar, EmptyWatchlist, AddFilmModal, MovieGrid
```

---

## Routes & Feature Breakdown

1. **Landing Showcase (`/` and `/dashboard`)**
   - Powered by `src/app/page.tsx` and `src/features/dashboard/landing/`.
   - Displays a featured show hero (*Study Group*), cast list, episode guide, rotating film arc (`SelectedFilmsArc`), trailer modal (`WatchModal`), and a `react-hook-form` + `zod` filter modal (`SearchFilterModal`).
   - Interactive actions (watch trailer, open filter) check `getStoredUser()` and redirect unauthenticated visitors to `/login`.

2. **Authentication (`/login`, `/register`)**
   - Powered by `src/features/auth/`.
   - Uses client-side mock authentication against `DEMO_ACCOUNTS` in `src/features/auth/hooks/useLogin.ts`.
   - Supports `?redirect=<path>` query parameters so protected navigation links return the user to their intended destination after sign-in.
   - **Demo Accounts:**
     - `alex@ThayWatch.com` / `alex1234` (Alex Morgan)
     - `mia@ThayWatch.com` / `mia2024` (Mia Chen)
     - `ryan@ThayWatch.com` / `ryan2024` (Ryan Brooks)

3. **Home Feed (`/home`)**
   - Powered by `src/app/home/page.tsx` and `src/features/home/`.
   - Displays `HeroBanner` (`FEATURED_HERO_MOVIES`), `TrendingSection`, `Top Rated`, and `Coming Soon` movie rows.

4. **Movies Catalog & Movie Detail (`/movies`)**
   - Powered by `src/app/movies/page.tsx` and `src/features/movies/`.
   - `useMoviesFilter` handles search query, genre, release year, language, minimum rating, sorting, and pagination over `INITIAL_MOVIES` (`src/features/movies/data.ts`).
   - Selecting a movie renders `MovieDetailPage` inline (`selectedMovie` state) with hero metadata, cast list, rating breakdown, user review submission form (`MovieReviewForm`), and similar movies.
   - Bookmarking a movie syncs directly with `localStorage` (`ThayWatch_watchlist`).

5. **Genres (`/genres`)**
   - Powered by `src/app/genres/page.tsx` and `src/features/genres/`.
   - Filterable grid of genres (`all`, `has-films`, `empty`). Clicking a genre opens `GenreDetailModal` where users can view films or dynamically add a film (`AddFilmModal`). Users can also create new custom genres via `AddGenreModal`.

6. **Actors (`/actors` & `/actors/[id]`)**
   - Powered by `src/features/actors/` (`MOCK_ACTORS` in `service.ts`).
   - `/actors` provides live search by name, nationality, or known titles, plus `AddActorModal`.
   - `/actors/[id]` unwraps Next.js 16 `params: Promise<{ id: string }>` via `React.use(params)` to render biography, metadata, and filmography cards.

7. **Watchlist (`/watchlist`)**
   - Powered by `src/app/watchlist/page.tsx` and `src/features/watchlist/hooks/useWatchlist.ts`.
   - Reads/writes saved movies from `localStorage` (`ThayWatch_watchlist`), with dynamic genre/year filters, empty state handling, and `AddFilmModal`.

8. **User Profile (`/profiles`)**
   - Powered by `src/features/profiles/components/UserProfileDashboard.tsx`.
   - Hydrates user identity from `getStoredUser()` and manages tabbed views (`Overview`, watched/saved movie categories, user reviews, profile editing modal, and sign-out).

9. **Global Navigation, Search & Theme (`src/features/shared/`)**
   - **`Navbar` (`navbar.tsx`) & `Footer` (`footer.tsx`):** Auth-gated navigation links (`/home`, `/movies`, `/genres`, `/actors`, `/watchlist`, `/profiles`) that redirect unauthenticated users to `/login?redirect=<target-path>`, plus `LanguageSwitcher` (`EN` / `ខ្មែរ`), user avatar pill + logout button, and mobile drawer (`MobileSidebar`).
   - **Global Search (`SearchModal.tsx`):** Triggered via the search icon or `Ctrl+K` / `Cmd+K`. Searches across pages, `INITIAL_MOVIES`, `INITIAL_GENRES`, `MOCK_ACTORS`, and the user's `ThayWatch_watchlist` (also auth-gated when unauthenticated).
   - **Theme Switching (`themeTransition.ts`):** Toggles `html.dark` and persists to `localStorage` (`theme`), animating a smooth circular clip-path reveal from the clicked button via `document.startViewTransition`.

---

## i18n & Coding Conventions

- **Supported Languages:** English (`en`) and Khmer (`kh`, `ភាសាខ្មែរ`) managed via `src/i18n/` and toggled with `LanguageSwitcher`.
- **Khmer Font:** Uses `Google_Sans` (`--font-google-sans`) enforced on `html[data-locale="kh"]` (including `.font-sans` and `.font-serif` headings) in `src/app/globals.css`.
- **Translation Scope Rule:** Translate UI text, cards, buttons, modals, validation errors, Khmer-produced film titles (`src/features/movies/translateMovie.ts`), genre categories (`src/features/genres/translateGenre.ts`), and Khmer actor names & nationalities (`src/features/actors/translateActor.ts`), **while keeping foreign actor names and foreign film titles untranslated**.
- **Hydration Safety:** Never read `localStorage` inside `useState(() => ...)` initializers or render bodies in Client Components; always sync `localStorage` inside `useEffect` to prevent Next.js SSR hydration mismatches.

---

## State, Persistence & Event Conventions

Currently, the app runs **100% client-side** without an external backend database. Cross-page state is coordinated via `localStorage` and window events:

| Key / Event | Type | Purpose |
| --- | --- | --- |
| `ThayWatch_session` | `localStorage` | Stores the logged-in `DemoAccount` JSON object (`getStoredUser` / `saveStoredUser` / `clearStoredUser`). |
| `ThayWatch_watchlist` | `localStorage` | Stores the array of bookmarked/watchlist movie objects shared across `/movies`, `/watchlist`, and `SearchModal`. |
| `ThayWatch_locale` / `NEXT_LOCALE` | `localStorage` & Cookie | Stores the active language (`"en"` or `"kh"`), synced to `<html lang>` and `data-locale` via `I18nProvider`. |
| `theme` | `localStorage` | Stores `"dark"` or `"light"`, synced onto `document.documentElement.classList`. |
| `ThayWatch-session-changed` | `Window Event` | Dispatched whenever auth session or watchlist state updates so `Navbar` and active views stay in sync within the same tab. |
| `ThayWatch-locale-changed` | `Window Event` | Dispatched whenever the active language (`en` / `kh`) changes via `LanguageSwitcher`. |

---

## Mock Data Locations (Where to Connect a Real API Later)

If migrating from static data to a backend API or database, replace or wrap these sources:
- **Landing Showcase Data:** `src/features/dashboard/landing/data.ts` & `useDataDetail.ts`
- **Home Feed Data:** `src/features/home/mock-up.ts`
- **Movies Catalog Data:** `src/features/movies/data.ts` (`INITIAL_MOVIES`)
- **Genres Data:** `src/features/genres/data.ts` (`INITIAL_GENRES`)
- **Actors Data:** `src/features/actors/service.ts` (`MOCK_ACTORS`)
- **Profile Sample Data:** `src/features/profiles/mock-up-data.ts`
- **Auth Accounts:** `src/features/auth/hooks/useLogin.ts` (`DEMO_ACCOUNTS`) & `src/features/auth/useRegister.ts`
