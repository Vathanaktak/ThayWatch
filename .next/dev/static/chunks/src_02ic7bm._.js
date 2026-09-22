(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/movies/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CineVerseApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MovieFilterBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/MovieFilterBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MovieGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/MovieGrid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MoivePagination$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/MoivePagination.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$hooks$2f$useMoviesFilter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/hooks/useMoviesFilter.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieDetailPage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
function CineVerseApp() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(61);
    if ($[0] !== "7b2425550bf447149df355566b060bba6851a2589e93cd0a2b94eac1c0d39f3b") {
        for(let $i = 0; $i < 61; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7b2425550bf447149df355566b060bba6851a2589e93cd0a2b94eac1c0d39f3b";
    }
    const [isDark, setIsDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [favorites, setFavorites] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const [selectedMovie, setSelectedMovie] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "CineVerseApp[useEffect()]": ()=>{
                const syncTheme = {
                    "CineVerseApp[useEffect() > syncTheme]": ()=>setIsDark(document.documentElement.classList.contains("dark"))
                }["CineVerseApp[useEffect() > syncTheme]"];
                syncTheme();
                const observer = new MutationObserver(syncTheme);
                observer.observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: [
                        "class"
                    ]
                });
                return ()=>observer.disconnect();
            }
        })["CineVerseApp[useEffect()]"];
        t2 = [];
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    const { moviesList, searchQuery, setSearchQuery, selectedGenre, setSelectedGenre, selectedYear, setSelectedYear, selectedLang, setSelectedLang, minRating, setMinRating, sortBy, setSortBy, currentPage, setCurrentPage, totalPages, filteredMovies, paginatedMovies } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$hooks$2f$useMoviesFilter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMoviesFilter"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_MOVIES"]);
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "CineVerseApp[toggleFavorite]": (movieId, e)=>{
                e.stopPropagation();
                setFavorites({
                    "CineVerseApp[toggleFavorite > setFavorites()]": (prev)=>prev.includes(movieId) ? prev.filter({
                            "CineVerseApp[toggleFavorite > setFavorites() > prev.filter()]": (id)=>id !== movieId
                        }["CineVerseApp[toggleFavorite > setFavorites() > prev.filter()]"]) : [
                            ...prev,
                            movieId
                        ]
                }["CineVerseApp[toggleFavorite > setFavorites()]"]);
            }
        })["CineVerseApp[toggleFavorite]"];
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const toggleFavorite = t3;
    const mapMovieToDetail = _CineVerseAppMapMovieToDetail;
    if (selectedMovie) {
        let t4;
        if ($[5] !== selectedMovie) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieDetailPage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                initialMovie: mapMovieToDetail(selectedMovie)
            }, void 0, false, {
                fileName: "[project]/src/app/movies/page.tsx",
                lineNumber: 97,
                columnNumber: 12
            }, this);
            $[5] = selectedMovie;
            $[6] = t4;
        } else {
            t4 = $[6];
        }
        return t4;
    }
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Movies"
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 107,
            columnNumber: 10
        }, this);
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== filteredMovies.length) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs sm:text-sm font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20",
                    children: [
                        filteredMovies.length,
                        " films found"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/movies/page.tsx",
                    lineNumber: 114,
                    columnNumber: 105
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 114,
            columnNumber: 10
        }, this);
        $[8] = filteredMovies.length;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const t6 = `mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`;
    let t7;
    if ($[10] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t6,
            children: "Discover, filter, and review top cinematic blockbusters and independent masterpieces."
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 123,
            columnNumber: 10
        }, this);
        $[10] = t6;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== t5 || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t5,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 131,
            columnNumber: 10
        }, this);
        $[12] = t5;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    const t9 = `px-3 py-1.5 rounded-lg border ${isDark ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"}`;
    let t10;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-slate-500",
            children: "Bookmarks:"
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] !== favorites.length) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-bold text-amber-400",
            children: favorites.length
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 148,
            columnNumber: 11
        }, this);
        $[16] = favorites.length;
        $[17] = t11;
    } else {
        t11 = $[17];
    }
    let t12;
    if ($[18] !== t11 || $[19] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            children: [
                t10,
                " ",
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[18] = t11;
        $[19] = t9;
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    const t13 = `px-3 py-1.5 rounded-lg border ${isDark ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"}`;
    let t14;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-slate-500",
            children: "Total Database:"
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 166,
            columnNumber: 11
        }, this);
        $[21] = t14;
    } else {
        t14 = $[21];
    }
    let t15;
    if ($[22] !== moviesList.length) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-bold text-amber-400",
            children: moviesList.length
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[22] = moviesList.length;
        $[23] = t15;
    } else {
        t15 = $[23];
    }
    let t16;
    if ($[24] !== t13 || $[25] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t13,
            children: [
                t14,
                " ",
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 181,
            columnNumber: 11
        }, this);
        $[24] = t13;
        $[25] = t15;
        $[26] = t16;
    } else {
        t16 = $[26];
    }
    let t17;
    if ($[27] !== t12 || $[28] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center space-x-4 text-xs",
            children: [
                t12,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 190,
            columnNumber: 11
        }, this);
        $[27] = t12;
        $[28] = t16;
        $[29] = t17;
    } else {
        t17 = $[29];
    }
    let t18;
    if ($[30] !== t17 || $[31] !== t8) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-800/40 gap-4",
            children: [
                t8,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[30] = t17;
        $[31] = t8;
        $[32] = t18;
    } else {
        t18 = $[32];
    }
    let t19;
    if ($[33] !== isDark || $[34] !== minRating || $[35] !== searchQuery || $[36] !== selectedGenre || $[37] !== selectedLang || $[38] !== selectedYear || $[39] !== setMinRating || $[40] !== setSearchQuery || $[41] !== setSelectedGenre || $[42] !== setSelectedLang || $[43] !== setSelectedYear || $[44] !== setSortBy || $[45] !== sortBy) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MovieFilterBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieFilterBar"], {
            searchQuery: searchQuery,
            setSearchQuery: setSearchQuery,
            selectedGenre: selectedGenre,
            setSelectedGenre: setSelectedGenre,
            selectedYear: selectedYear,
            setSelectedYear: setSelectedYear,
            selectedLang: selectedLang,
            setSelectedLang: setSelectedLang,
            minRating: minRating,
            setMinRating: setMinRating,
            sortBy: sortBy,
            setSortBy: setSortBy,
            isDark: isDark
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 208,
            columnNumber: 11
        }, this);
        $[33] = isDark;
        $[34] = minRating;
        $[35] = searchQuery;
        $[36] = selectedGenre;
        $[37] = selectedLang;
        $[38] = selectedYear;
        $[39] = setMinRating;
        $[40] = setSearchQuery;
        $[41] = setSelectedGenre;
        $[42] = setSelectedLang;
        $[43] = setSelectedYear;
        $[44] = setSortBy;
        $[45] = sortBy;
        $[46] = t19;
    } else {
        t19 = $[46];
    }
    let t20;
    if ($[47] !== favorites || $[48] !== isDark || $[49] !== paginatedMovies) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MovieGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieGrid"], {
            movies: paginatedMovies,
            favorites: favorites,
            onToggleFavorite: toggleFavorite,
            onSelectMovie: setSelectedMovie,
            isDark: isDark
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 228,
            columnNumber: 11
        }, this);
        $[47] = favorites;
        $[48] = isDark;
        $[49] = paginatedMovies;
        $[50] = t20;
    } else {
        t20 = $[50];
    }
    let t21;
    if ($[51] !== currentPage || $[52] !== isDark || $[53] !== setCurrentPage || $[54] !== totalPages) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MoivePagination$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MoviePagination"], {
            currentPage: currentPage,
            totalPages: totalPages,
            onPageChange: setCurrentPage,
            isDark: isDark
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 238,
            columnNumber: 11
        }, this);
        $[51] = currentPage;
        $[52] = isDark;
        $[53] = setCurrentPage;
        $[54] = totalPages;
        $[55] = t21;
    } else {
        t21 = $[55];
    }
    let t22;
    if ($[56] !== t18 || $[57] !== t19 || $[58] !== t20 || $[59] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen font-sans transition-colors duration-300 bg-slate-50 text-slate-900 dark:bg-[#0a0a0c] dark:text-slate-100 selection:bg-amber-400 selection:text-amber-950 dark:selection:bg-amber-500/30 dark:selection:text-amber-300",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
                children: [
                    t18,
                    t19,
                    t20,
                    t21
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/movies/page.tsx",
                lineNumber: 249,
                columnNumber: 256
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 249,
            columnNumber: 11
        }, this);
        $[56] = t18;
        $[57] = t19;
        $[58] = t20;
        $[59] = t21;
        $[60] = t22;
    } else {
        t22 = $[60];
    }
    return t22;
}
_s(CineVerseApp, "NQOm4Wg0D/bStYBm5WDwV5+/6vQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$hooks$2f$useMoviesFilter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMoviesFilter"]
    ];
});
_c = CineVerseApp;
function _CineVerseAppMapMovieToDetail(movie) {
    return {
        id: movie.id,
        title: movie.title,
        genres: [
            movie.genre
        ],
        rating: movie.rating,
        reviewCount: 0,
        year: movie.year,
        duration: movie.duration,
        language: movie.language,
        director: movie.director,
        synopsis: movie.synopsis,
        posterUrl: movie.posterUrl,
        backdropUrl: movie.backdropUrl || movie.posterUrl,
        ratingBreakdown: [
            {
                stars: 5,
                count: 0
            },
            {
                stars: 4,
                count: 0
            },
            {
                stars: 3,
                count: 0
            },
            {
                stars: 2,
                count: 0
            },
            {
                stars: 1,
                count: 0
            }
        ],
        cast: [],
        reviews: [],
        similarMovies: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_MOVIES"].filter({
            "CineVerseApp[mapMovieToDetail > INITIAL_MOVIES.filter()]": (item)=>item.id !== movie.id
        }["CineVerseApp[mapMovieToDetail > INITIAL_MOVIES.filter()]"]).slice(0, 6).map(_CineVerseAppMapMovieToDetailAnonymous)
    };
}
function _CineVerseAppMapMovieToDetailAnonymous(item_0) {
    return {
        id: item_0.id,
        title: item_0.title,
        year: item_0.year,
        rating: item_0.rating,
        posterUrl: item_0.posterUrl
    };
}
var _c;
__turbopack_context__.k.register(_c, "CineVerseApp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/ThemeToggle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-client] (ecmascript) <export default as Moon>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ThemeToggle() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "195ad4aba14b39eeeaaea919f24067c48c46050d7b79aba007aa6d0f19fcb69e") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "195ad4aba14b39eeeaaea919f24067c48c46050d7b79aba007aa6d0f19fcb69e";
    }
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dark");
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "ThemeToggle[useEffect()]": ()=>{
                const savedTheme = localStorage.getItem("theme") || "dark";
                const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                const nextTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : prefersDark ? "dark" : "light";
                setTheme(nextTheme);
                document.documentElement.classList.toggle("dark", nextTheme === "dark");
            }
        })["ThemeToggle[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    let t3;
    if ($[3] !== theme) {
        t2 = ({
            "ThemeToggle[useEffect()]": ()=>{
                document.documentElement.classList.toggle("dark", theme === "dark");
                localStorage.setItem("theme", theme);
            }
        })["ThemeToggle[useEffect()]"];
        t3 = [
            theme
        ];
        $[3] = theme;
        $[4] = t2;
        $[5] = t3;
    } else {
        t2 = $[4];
        t3 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "ThemeToggle[toggleTheme]": ()=>setTheme(_ThemeToggleToggleThemeSetTheme)
        })["ThemeToggle[toggleTheme]"];
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    const toggleTheme = t4;
    let t5;
    if ($[7] !== theme) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: toggleTheme,
            type: "button",
            "aria-label": "Toggle visual theme",
            className: "p-2.5 rounded-full bg-slate-200 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 hover:text-amber-400 transition-colors",
            children: theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ThemeToggle.tsx",
                lineNumber: 65,
                columnNumber: 246
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ThemeToggle.tsx",
                lineNumber: 65,
                columnNumber: 276
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ThemeToggle.tsx",
            lineNumber: 65,
            columnNumber: 10
        }, this);
        $[7] = theme;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    return t5;
}
_s(ThemeToggle, "FlK6G7Zt7lQh0dxGWIvagq70vbs=");
_c = ThemeToggle;
function _ThemeToggleToggleThemeSetTheme(current) {
    return current === "dark" ? "light" : "dark";
}
var _c;
__turbopack_context__.k.register(_c, "ThemeToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/MoivePagination.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MoviePagination",
    ()=>MoviePagination
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
;
;
;
function MoviePagination(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(28);
    if ($[0] !== "6dc25d6fd2e9e87f458c27c914c291aab43b1c84a07e4180c715f363beb3b4c1") {
        for(let $i = 0; $i < 28; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6dc25d6fd2e9e87f458c27c914c291aab43b1c84a07e4180c715f363beb3b4c1";
    }
    const { currentPage, totalPages, onPageChange, isDark } = t0;
    const t1 = currentPage === 1;
    let t2;
    if ($[1] !== currentPage || $[2] !== onPageChange) {
        t2 = ({
            "MoviePagination[<button>.onClick]": ()=>onPageChange(currentPage - 1)
        })["MoviePagination[<button>.onClick]"];
        $[1] = currentPage;
        $[2] = onPageChange;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const t3 = `p-2.5 rounded-xl border transition disabled:opacity-30 disabled:cursor-not-allowed ${isDark ? "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"}`;
    let t4;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MoivePagination.tsx",
            lineNumber: 39,
            columnNumber: 10
        }, this);
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    let t5;
    if ($[5] !== t1 || $[6] !== t2 || $[7] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            disabled: t1,
            onClick: t2,
            className: t3,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MoivePagination.tsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== totalPages) {
        t6 = Array.from({
            length: totalPages
        }, _MoviePaginationArrayFrom);
        $[9] = totalPages;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== currentPage || $[12] !== isDark || $[13] !== onPageChange || $[14] !== t6) {
        t7 = t6.map({
            "MoviePagination[(anonymous)()]": (page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "MoviePagination[(anonymous)() > <button>.onClick]": ()=>onPageChange(page)
                    }["MoviePagination[(anonymous)() > <button>.onClick]"],
                    className: `w-10 h-10 text-xs font-bold rounded-xl transition ${currentPage === page ? "bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20" : isDark ? "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"}`,
                    children: page
                }, page, false, {
                    fileName: "[project]/src/feature/movies/components/MoivePagination.tsx",
                    lineNumber: 67,
                    columnNumber: 49
                }, this)
        }["MoviePagination[(anonymous)()]"]);
        $[11] = currentPage;
        $[12] = isDark;
        $[13] = onPageChange;
        $[14] = t6;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    const t8 = currentPage === totalPages;
    let t9;
    if ($[16] !== currentPage || $[17] !== onPageChange) {
        t9 = ({
            "MoviePagination[<button>.onClick]": ()=>onPageChange(currentPage + 1)
        })["MoviePagination[<button>.onClick]"];
        $[16] = currentPage;
        $[17] = onPageChange;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    const t10 = `p-2.5 rounded-xl border transition disabled:opacity-30 disabled:cursor-not-allowed ${isDark ? "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"}`;
    let t11;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
            className: "w-4 h-4"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MoivePagination.tsx",
            lineNumber: 94,
            columnNumber: 11
        }, this);
        $[19] = t11;
    } else {
        t11 = $[19];
    }
    let t12;
    if ($[20] !== t10 || $[21] !== t8 || $[22] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            disabled: t8,
            onClick: t9,
            className: t10,
            children: t11
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MoivePagination.tsx",
            lineNumber: 101,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t8;
        $[22] = t9;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] !== t12 || $[25] !== t5 || $[26] !== t7) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center space-x-2 pt-8",
            children: [
                t5,
                t7,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MoivePagination.tsx",
            lineNumber: 111,
            columnNumber: 11
        }, this);
        $[24] = t12;
        $[25] = t5;
        $[26] = t7;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    return t13;
}
_c = MoviePagination;
function _MoviePaginationArrayFrom(_, i) {
    return i + 1;
}
var _c;
__turbopack_context__.k.register(_c, "MoviePagination");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/MovieCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieCard",
    ()=>MovieCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.mjs [app-client] (ecmascript) <export default as Info>");
;
;
;
function MovieCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(62);
    if ($[0] !== "af7d89edb8938391412b86d0040584c45eb587eebb33fdaf47814fd61359b556") {
        for(let $i = 0; $i < 62; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "af7d89edb8938391412b86d0040584c45eb587eebb33fdaf47814fd61359b556";
    }
    const { movie, isFavorite, onToggleFavorite, onSelectMovie, isDark } = t0;
    let t1;
    if ($[1] !== movie || $[2] !== onSelectMovie) {
        t1 = ({
            "MovieCard[<div>.onClick]": ()=>onSelectMovie(movie)
        })["MovieCard[<div>.onClick]"];
        $[1] = movie;
        $[2] = onSelectMovie;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const t2 = `group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${isDark ? "bg-[#12151f]/80 border-slate-800/80 hover:border-amber-500/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.2)]" : "bg-white border-slate-200 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10"}`;
    let t3;
    if ($[4] !== movie.posterUrl || $[5] !== movie.title) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: movie.posterUrl,
            alt: movie.title,
            className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 120,
            columnNumber: 10
        }, this);
        $[4] = movie.posterUrl;
        $[5] = movie.title;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
            className: "w-3.5 h-3.5 fill-amber-400 text-amber-400"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 129,
            columnNumber: 10
        }, this);
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== movie.rating) {
        t5 = movie.rating.toFixed(1);
        $[8] = movie.rating;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-3 left-3 z-10 flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-400 font-bold text-xs shadow-lg",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: t5
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
                    lineNumber: 144,
                    columnNumber: 208
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 144,
            columnNumber: 10
        }, this);
        $[10] = t5;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== movie.id || $[13] !== onToggleFavorite) {
        t7 = ({
            "MovieCard[<button>.onClick]": (e)=>onToggleFavorite(movie.id, e)
        })["MovieCard[<button>.onClick]"];
        $[12] = movie.id;
        $[13] = onToggleFavorite;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    const t8 = `absolute top-3 right-3 z-20 p-2 rounded-lg backdrop-blur-md transition-all duration-200 ${isFavorite ? "bg-amber-500 text-slate-950 shadow-lg scale-105" : isDark ? "bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-950/80" : "bg-white/80 text-slate-700 hover:text-slate-900 hover:bg-white"}`;
    const t9 = `w-4 h-4 ${isFavorite ? "fill-slate-950" : ""}`;
    let t10;
    if ($[15] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: t9
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 165,
            columnNumber: 11
        }, this);
        $[15] = t9;
        $[16] = t10;
    } else {
        t10 = $[16];
    }
    let t11;
    if ($[17] !== t10 || $[18] !== t7 || $[19] !== t8) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t7,
            className: t8,
            children: t10
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t7;
        $[19] = t8;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== movie || $[22] !== onSelectMovie) {
        t12 = ({
            "MovieCard[<button>.onClick]": (e_0)=>{
                e_0.stopPropagation();
                onSelectMovie(movie);
            }
        })["MovieCard[<button>.onClick]"];
        $[21] = movie;
        $[22] = onSelectMovie;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    let t14;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
            className: "w-3.5 h-3.5 fill-slate-950"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 198,
            columnNumber: 11
        }, this);
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Watch"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[24] = t13;
        $[25] = t14;
    } else {
        t13 = $[24];
        t14 = $[25];
    }
    let t15;
    if ($[26] !== t12) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t12,
            className: "flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all hover:scale-102",
            children: [
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 208,
            columnNumber: 11
        }, this);
        $[26] = t12;
        $[27] = t15;
    } else {
        t15 = $[27];
    }
    let t16;
    if ($[28] !== movie || $[29] !== onSelectMovie) {
        t16 = ({
            "MovieCard[<button>.onClick]": (e_1)=>{
                e_1.stopPropagation();
                onSelectMovie(movie);
            }
        })["MovieCard[<button>.onClick]"];
        $[28] = movie;
        $[29] = onSelectMovie;
        $[30] = t16;
    } else {
        t16 = $[30];
    }
    let t17;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
            className: "w-3.5 h-3.5"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        $[31] = t17;
    } else {
        t17 = $[31];
    }
    let t18;
    if ($[32] !== t16) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t16,
            className: "p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-105",
            title: "More Details",
            children: t17
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 237,
            columnNumber: 11
        }, this);
        $[32] = t16;
        $[33] = t18;
    } else {
        t18 = $[33];
    }
    let t19;
    if ($[34] !== t15 || $[35] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2",
                children: [
                    t15,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
                lineNumber: 245,
                columnNumber: 210
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 245,
            columnNumber: 11
        }, this);
        $[34] = t15;
        $[35] = t18;
        $[36] = t19;
    } else {
        t19 = $[36];
    }
    let t20;
    if ($[37] !== t11 || $[38] !== t19 || $[39] !== t3 || $[40] !== t6) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative aspect-[2/3] w-full overflow-hidden bg-slate-900",
            children: [
                t3,
                t6,
                t11,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 254,
            columnNumber: 11
        }, this);
        $[37] = t11;
        $[38] = t19;
        $[39] = t3;
        $[40] = t6;
        $[41] = t20;
    } else {
        t20 = $[41];
    }
    const t21 = `text-sm font-bold truncate group-hover:text-amber-400 transition-colors ${isDark ? "text-white" : "text-slate-900"}`;
    let t22;
    if ($[42] !== movie.title || $[43] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: t21,
            children: movie.title
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 266,
            columnNumber: 11
        }, this);
        $[42] = movie.title;
        $[43] = t21;
        $[44] = t22;
    } else {
        t22 = $[44];
    }
    const t23 = `flex items-center justify-between text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`;
    let t24;
    if ($[45] !== movie.year) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: movie.year
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 276,
            columnNumber: 11
        }, this);
        $[45] = movie.year;
        $[46] = t24;
    } else {
        t24 = $[46];
    }
    const t25 = `px-2 py-0.5 rounded border text-[10px] uppercase tracking-wider ${isDark ? "bg-slate-500/10 border-slate-500/20 text-slate-200" : "bg-slate-100 border-slate-200 text-slate-700"}`;
    let t26;
    if ($[47] !== movie.genre || $[48] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t25,
            children: movie.genre
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 285,
            columnNumber: 11
        }, this);
        $[47] = movie.genre;
        $[48] = t25;
        $[49] = t26;
    } else {
        t26 = $[49];
    }
    let t27;
    if ($[50] !== t23 || $[51] !== t24 || $[52] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t23,
            children: [
                t24,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[50] = t23;
        $[51] = t24;
        $[52] = t26;
        $[53] = t27;
    } else {
        t27 = $[53];
    }
    let t28;
    if ($[54] !== t22 || $[55] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 space-y-1",
            children: [
                t22,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 304,
            columnNumber: 11
        }, this);
        $[54] = t22;
        $[55] = t27;
        $[56] = t28;
    } else {
        t28 = $[56];
    }
    let t29;
    if ($[57] !== t1 || $[58] !== t2 || $[59] !== t20 || $[60] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            onClick: t1,
            className: t2,
            children: [
                t20,
                t28
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieCard.tsx",
            lineNumber: 313,
            columnNumber: 11
        }, this);
        $[57] = t1;
        $[58] = t2;
        $[59] = t20;
        $[60] = t28;
        $[61] = t29;
    } else {
        t29 = $[61];
    }
    return t29;
}
_c = MovieCard;
var _c;
__turbopack_context__.k.register(_c, "MovieCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/MovieFilterBar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieFilterBar",
    ()=>MovieFilterBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
;
;
;
function MovieFilterBar(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(70);
    if ($[0] !== "ee0c3079161367bb4bdc82e5043e3d85a19bb030884bf7965ec62c30b4b0f6a4") {
        for(let $i = 0; $i < 70; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ee0c3079161367bb4bdc82e5043e3d85a19bb030884bf7965ec62c30b4b0f6a4";
    }
    const { searchQuery, setSearchQuery, selectedGenre, setSelectedGenre, selectedYear, setSelectedYear, selectedLang, setSelectedLang, sortBy, setSortBy, isDark } = t0;
    const filterBarBg = isDark ? "bg-[#11131c]/90 border-slate-800/80" : "bg-white/90 border-slate-200 shadow-sm";
    const t1 = `p-4 rounded-2xl border mb-8 ${filterBarBg} shadow-xl backdrop-blur-sm`;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
            className: "w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    let t3;
    if ($[2] !== setSearchQuery) {
        t3 = ({
            "MovieFilterBar[<input>.onChange]": (e)=>setSearchQuery(e.target.value)
        })["MovieFilterBar[<input>.onChange]"];
        $[2] = setSearchQuery;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const t4 = `w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition ${isDark ? "bg-slate-900/90 border-slate-800 text-slate-100 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"}`;
    let t5;
    if ($[4] !== searchQuery || $[5] !== t3 || $[6] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            value: searchQuery,
            onChange: t3,
            placeholder: "Search title, director...",
            className: t4
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 62,
            columnNumber: 10
        }, this);
        $[4] = searchQuery;
        $[5] = t3;
        $[6] = t4;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] !== isDark || $[9] !== searchQuery || $[10] !== setSearchQuery) {
        t6 = searchQuery && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "MovieFilterBar[<button>.onClick]": ()=>setSearchQuery("")
            }["MovieFilterBar[<button>.onClick]"],
            className: `absolute right-3 top-3 ${isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-700"}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
                lineNumber: 74,
                columnNumber: 171
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 72,
            columnNumber: 25
        }, this);
        $[8] = isDark;
        $[9] = searchQuery;
        $[10] = setSearchQuery;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t5 || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative lg:col-span-2",
            children: [
                t2,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 84,
            columnNumber: 10
        }, this);
        $[12] = t5;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== setSelectedGenre) {
        t8 = ({
            "MovieFilterBar[<select>.onChange]": (e_0)=>setSelectedGenre(e_0.target.value)
        })["MovieFilterBar[<select>.onChange]"];
        $[15] = setSelectedGenre;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    const t9 = `w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${isDark ? "bg-slate-900/90 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-800"}`;
    let t10;
    let t11;
    let t12;
    let t13;
    let t14;
    let t15;
    let t16;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "All Genres",
            children: "All Genres"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 110,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Sci-Fi",
            children: "Sci-Fi"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 111,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Action",
            children: "Action"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Drama",
            children: "Drama"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 113,
            columnNumber: 11
        }, this);
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Thriller",
            children: "Thriller"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 114,
            columnNumber: 11
        }, this);
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Fantasy",
            children: "Fantasy"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 115,
            columnNumber: 11
        }, this);
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Mystery",
            children: "Mystery"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t11;
        $[19] = t12;
        $[20] = t13;
        $[21] = t14;
        $[22] = t15;
        $[23] = t16;
    } else {
        t10 = $[17];
        t11 = $[18];
        t12 = $[19];
        t13 = $[20];
        t14 = $[21];
        t15 = $[22];
        t16 = $[23];
    }
    let t17;
    if ($[24] !== selectedGenre || $[25] !== t8 || $[26] !== t9) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: selectedGenre,
                onChange: t8,
                className: t9,
                children: [
                    t10,
                    t11,
                    t12,
                    t13,
                    t14,
                    t15,
                    t16
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
                lineNumber: 135,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[24] = selectedGenre;
        $[25] = t8;
        $[26] = t9;
        $[27] = t17;
    } else {
        t17 = $[27];
    }
    let t18;
    if ($[28] !== setSelectedYear) {
        t18 = ({
            "MovieFilterBar[<select>.onChange]": (e_1)=>setSelectedYear(e_1.target.value)
        })["MovieFilterBar[<select>.onChange]"];
        $[28] = setSelectedYear;
        $[29] = t18;
    } else {
        t18 = $[29];
    }
    const t19 = `w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${isDark ? "bg-slate-900/90 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-800"}`;
    let t20;
    let t21;
    let t22;
    let t23;
    let t24;
    if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "All Years",
            children: "All Years"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 160,
            columnNumber: 11
        }, this);
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "2024",
            children: "2024"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "2023",
            children: "2023"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "2022",
            children: "2022"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 163,
            columnNumber: 11
        }, this);
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "2021",
            children: "2021"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 164,
            columnNumber: 11
        }, this);
        $[30] = t20;
        $[31] = t21;
        $[32] = t22;
        $[33] = t23;
        $[34] = t24;
    } else {
        t20 = $[30];
        t21 = $[31];
        t22 = $[32];
        t23 = $[33];
        t24 = $[34];
    }
    let t25;
    if ($[35] !== selectedYear || $[36] !== t18 || $[37] !== t19) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: selectedYear,
                onChange: t18,
                className: t19,
                children: [
                    t20,
                    t21,
                    t22,
                    t23,
                    t24
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
                lineNumber: 179,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        $[35] = selectedYear;
        $[36] = t18;
        $[37] = t19;
        $[38] = t25;
    } else {
        t25 = $[38];
    }
    let t26;
    if ($[39] !== setSelectedLang) {
        t26 = ({
            "MovieFilterBar[<select>.onChange]": (e_2)=>setSelectedLang(e_2.target.value)
        })["MovieFilterBar[<select>.onChange]"];
        $[39] = setSelectedLang;
        $[40] = t26;
    } else {
        t26 = $[40];
    }
    const t27 = `w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${isDark ? "bg-slate-900/90 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-800"}`;
    let t28;
    let t29;
    let t30;
    let t31;
    let t32;
    let t33;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "All Languages",
            children: "All Languages"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 205,
            columnNumber: 11
        }, this);
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "English",
            children: "English"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 206,
            columnNumber: 11
        }, this);
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "French",
            children: "French"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 207,
            columnNumber: 11
        }, this);
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Spanish",
            children: "Spanish"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 208,
            columnNumber: 11
        }, this);
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "German",
            children: "German"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 209,
            columnNumber: 11
        }, this);
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Japanese",
            children: "Japanese"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[41] = t28;
        $[42] = t29;
        $[43] = t30;
        $[44] = t31;
        $[45] = t32;
        $[46] = t33;
    } else {
        t28 = $[41];
        t29 = $[42];
        t30 = $[43];
        t31 = $[44];
        t32 = $[45];
        t33 = $[46];
    }
    let t34;
    if ($[47] !== selectedLang || $[48] !== t26 || $[49] !== t27) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: selectedLang,
                onChange: t26,
                className: t27,
                children: [
                    t28,
                    t29,
                    t30,
                    t31,
                    t32,
                    t33
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
                lineNumber: 227,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 227,
            columnNumber: 11
        }, this);
        $[47] = selectedLang;
        $[48] = t26;
        $[49] = t27;
        $[50] = t34;
    } else {
        t34 = $[50];
    }
    let t35;
    if ($[51] !== setSortBy) {
        t35 = ({
            "MovieFilterBar[<select>.onChange]": (e_3)=>setSortBy(e_3.target.value)
        })["MovieFilterBar[<select>.onChange]"];
        $[51] = setSortBy;
        $[52] = t35;
    } else {
        t35 = $[52];
    }
    const t36 = `w-full py-2.5 px-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition cursor-pointer ${isDark ? "bg-slate-900/90 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-800"}`;
    let t37;
    let t38;
    let t39;
    let t40;
    if ($[53] === Symbol.for("react.memo_cache_sentinel")) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Highest Rated",
            children: "Highest Rated"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 251,
            columnNumber: 11
        }, this);
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Release Year (Newest)",
            children: "Release Year (Newest)"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 252,
            columnNumber: 11
        }, this);
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Release Year (Oldest)",
            children: "Release Year (Oldest)"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 253,
            columnNumber: 11
        }, this);
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "Title (A-Z)",
            children: "Title (A-Z)"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 254,
            columnNumber: 11
        }, this);
        $[53] = t37;
        $[54] = t38;
        $[55] = t39;
        $[56] = t40;
    } else {
        t37 = $[53];
        t38 = $[54];
        t39 = $[55];
        t40 = $[56];
    }
    let t41;
    if ($[57] !== sortBy || $[58] !== t35 || $[59] !== t36) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: sortBy,
                onChange: t35,
                className: t36,
                children: [
                    t37,
                    t38,
                    t39,
                    t40
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
                lineNumber: 267,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 267,
            columnNumber: 11
        }, this);
        $[57] = sortBy;
        $[58] = t35;
        $[59] = t36;
        $[60] = t41;
    } else {
        t41 = $[60];
    }
    let t42;
    if ($[61] !== t17 || $[62] !== t25 || $[63] !== t34 || $[64] !== t41 || $[65] !== t7) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3",
            children: [
                t7,
                t17,
                t25,
                t34,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 277,
            columnNumber: 11
        }, this);
        $[61] = t17;
        $[62] = t25;
        $[63] = t34;
        $[64] = t41;
        $[65] = t7;
        $[66] = t42;
    } else {
        t42 = $[66];
    }
    let t43;
    if ($[67] !== t1 || $[68] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: t42
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieFilterBar.tsx",
            lineNumber: 289,
            columnNumber: 11
        }, this);
        $[67] = t1;
        $[68] = t42;
        $[69] = t43;
    } else {
        t43 = $[69];
    }
    return t43;
}
_c = MovieFilterBar;
var _c;
__turbopack_context__.k.register(_c, "MovieFilterBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/MovieGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieGrid",
    ()=>MovieGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MovieCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/MovieCard.tsx [app-client] (ecmascript)");
;
;
;
function MovieGrid(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "4a565cae66ba2bbeebddf9258faa2c7968800544b3847baa6eb31686ac76e858") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4a565cae66ba2bbeebddf9258faa2c7968800544b3847baa6eb31686ac76e858";
    }
    const { movies, favorites, onToggleFavorite, onSelectMovie, isDark } = t0;
    if (movies.length === 0) {
        const t1 = `text-center py-20 border border-dashed rounded-2xl ${isDark ? "border-slate-800 bg-slate-900/30" : "border-slate-200 bg-slate-50"}`;
        const t2 = `text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`;
        let t3;
        if ($[1] !== t2) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: t2,
                children: "No movies match your active filters."
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/MovieGrid.tsx",
                lineNumber: 32,
                columnNumber: 12
            }, this);
            $[1] = t2;
            $[2] = t3;
        } else {
            t3 = $[2];
        }
        let t4;
        if ($[3] !== t1 || $[4] !== t3) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t1,
                children: t3
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/MovieGrid.tsx",
                lineNumber: 40,
                columnNumber: 12
            }, this);
            $[3] = t1;
            $[4] = t3;
            $[5] = t4;
        } else {
            t4 = $[5];
        }
        return t4;
    }
    let t1;
    if ($[6] !== favorites || $[7] !== isDark || $[8] !== movies || $[9] !== onSelectMovie || $[10] !== onToggleFavorite) {
        let t2;
        if ($[12] !== favorites || $[13] !== isDark || $[14] !== onSelectMovie || $[15] !== onToggleFavorite) {
            t2 = ({
                "MovieGrid[movies.map()]": (movie)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$MovieCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieCard"], {
                        movie: movie,
                        isFavorite: favorites.includes(movie.id),
                        onToggleFavorite: onToggleFavorite,
                        onSelectMovie: onSelectMovie,
                        isDark: isDark
                    }, movie.id, false, {
                        fileName: "[project]/src/feature/movies/components/MovieGrid.tsx",
                        lineNumber: 54,
                        columnNumber: 45
                    }, this)
            })["MovieGrid[movies.map()]"];
            $[12] = favorites;
            $[13] = isDark;
            $[14] = onSelectMovie;
            $[15] = onToggleFavorite;
            $[16] = t2;
        } else {
            t2 = $[16];
        }
        t1 = movies.map(t2);
        $[6] = favorites;
        $[7] = isDark;
        $[8] = movies;
        $[9] = onSelectMovie;
        $[10] = onToggleFavorite;
        $[11] = t1;
    } else {
        t1 = $[11];
    }
    let t2;
    if ($[17] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6",
            children: t1
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/MovieGrid.tsx",
            lineNumber: 76,
            columnNumber: 10
        }, this);
        $[17] = t1;
        $[18] = t2;
    } else {
        t2 = $[18];
    }
    return t2;
}
_c = MovieGrid;
var _c;
__turbopack_context__.k.register(_c, "MovieGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieCastList",
    ()=>MovieCastList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
"use client";
;
;
;
function MovieCastList(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "fc33f8cb8c73aaefc338ca725173ae73dad090ef96d6295726ce8b76b6eade49") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "fc33f8cb8c73aaefc338ca725173ae73dad090ef96d6295726ce8b76b6eade49";
    }
    const { cast } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "w-1.5 h-5 bg-amber-500 rounded-full"
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
                    lineNumber: 19,
                    columnNumber: 99
                }, this),
                " Cast"
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== cast) {
        t2 = cast.map(_MovieCastListCastMap);
        $[2] = cast;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "space-y-4",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4",
                    children: t2
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
                    lineNumber: 34,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
            lineNumber: 34,
            columnNumber: 10
        }, this);
        $[4] = t2;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    return t3;
}
_c = MovieCastList;
function _MovieCastListCastMap(member, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            y: 15
        },
        animate: {
            opacity: 1,
            y: 0
        },
        transition: {
            delay: index * 0.05,
            duration: 0.3
        },
        className: "flex flex-col items-center p-3 rounded-2xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs hover:border-amber-500/50 transition-all text-center group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-20 h-20 rounded-2xl overflow-hidden mb-2 border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: member.avatarUrl,
                    alt: member.name,
                    className: "w-full h-full object-cover"
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
                    lineNumber: 52,
                    columnNumber: 358
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
                lineNumber: 52,
                columnNumber: 209
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs font-bold text-slate-900 dark:text-white truncate w-full",
                children: member.name
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
                lineNumber: 52,
                columnNumber: 451
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[11px] text-slate-500 dark:text-slate-400 truncate w-full",
                children: member.role
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
                lineNumber: 52,
                columnNumber: 548
            }, this)
        ]
    }, member.id, true, {
        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx",
        lineNumber: 43,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "MovieCastList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieDetailHero",
    ()=>MovieDetailHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [app-client] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
"use client";
;
;
;
;
function MovieDetailHero(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(74);
    if ($[0] !== "ef780819f4d9fc9d7f5b32929b241263f5ed3dfcdd12f42f8ee71ebe08c25f3b") {
        for(let $i = 0; $i < 74; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ef780819f4d9fc9d7f5b32929b241263f5ed3dfcdd12f42f8ee71ebe08c25f3b";
    }
    const { movie, isWatchlisted, isLiked, onToggleWatchlist, onToggleLike } = t0;
    const t1 = `url(${movie.backdropUrl || movie.posterUrl})`;
    let t2;
    if ($[1] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-cover bg-center filter brightness-50 dark:brightness-40 blur-xs scale-105",
            style: {
                backgroundImage: t1
            }
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[1] = t1;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 42,
            columnNumber: 10
        }, this);
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    let t5;
    let t6;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            opacity: 0,
            scale: 0.95
        };
        t5 = {
            opacity: 1,
            scale: 1
        };
        t6 = {
            duration: 0.4
        };
        $[4] = t4;
        $[5] = t5;
        $[6] = t6;
    } else {
        t4 = $[4];
        t5 = $[5];
        t6 = $[6];
    }
    let t7;
    if ($[7] !== movie.posterUrl || $[8] !== movie.title) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t4,
            animate: t5,
            transition: t6,
            className: "w-44 h-64 rounded-2xl overflow-hidden shadow-2xl shrink-0 border border-white/10",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: movie.posterUrl,
                alt: movie.title,
                className: "w-full h-full object-cover"
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
                lineNumber: 72,
                columnNumber: 157
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[7] = movie.posterUrl;
        $[8] = movie.title;
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t8;
    if ($[10] !== movie.genres) {
        t8 = movie.genres.map(_MovieDetailHeroMovieGenresMap);
        $[10] = movie.genres;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap gap-2",
            children: t8
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[12] = t8;
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] !== movie.title) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white",
            children: movie.title
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 97,
            columnNumber: 11
        }, this);
        $[14] = movie.title;
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
            className: "w-4 h-4 fill-amber-400"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 105,
            columnNumber: 11
        }, this);
        $[16] = t11;
    } else {
        t11 = $[16];
    }
    let t12;
    if ($[17] !== movie.rating) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex items-center gap-1.5 text-amber-400 font-bold bg-amber-400/10 px-2.5 py-0.5 rounded-lg border border-amber-400/20",
            children: [
                t11,
                movie.rating
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        $[17] = movie.rating;
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    let t13;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "•"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[19] = t13;
    } else {
        t13 = $[19];
    }
    let t14;
    if ($[20] !== movie.year) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: movie.year
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 127,
            columnNumber: 11
        }, this);
        $[20] = movie.year;
        $[21] = t14;
    } else {
        t14 = $[21];
    }
    let t15;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "•"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[22] = t15;
    } else {
        t15 = $[22];
    }
    let t16;
    if ($[23] !== movie.duration) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: movie.duration
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 142,
            columnNumber: 11
        }, this);
        $[23] = movie.duration;
        $[24] = t16;
    } else {
        t16 = $[24];
    }
    let t17;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "•"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 150,
            columnNumber: 11
        }, this);
        $[25] = t17;
    } else {
        t17 = $[25];
    }
    let t18;
    if ($[26] !== movie.language) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: movie.language
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 157,
            columnNumber: 11
        }, this);
        $[26] = movie.language;
        $[27] = t18;
    } else {
        t18 = $[27];
    }
    let t19;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "•"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 165,
            columnNumber: 11
        }, this);
        $[28] = t19;
    } else {
        t19 = $[28];
    }
    let t20;
    if ($[29] !== movie.director) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                "Dir. ",
                movie.director
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 172,
            columnNumber: 11
        }, this);
        $[29] = movie.director;
        $[30] = t20;
    } else {
        t20 = $[30];
    }
    let t21;
    if ($[31] !== t12 || $[32] !== t14 || $[33] !== t16 || $[34] !== t18 || $[35] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-slate-300",
            children: [
                t12,
                t13,
                t14,
                t15,
                t16,
                t17,
                t18,
                t19,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[31] = t12;
        $[32] = t14;
        $[33] = t16;
        $[34] = t18;
        $[35] = t20;
        $[36] = t21;
    } else {
        t21 = $[36];
    }
    let t22;
    if ($[37] !== movie.synopsis) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-slate-300 max-w-3xl leading-relaxed font-light",
            children: movie.synopsis
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 192,
            columnNumber: 11
        }, this);
        $[37] = movie.synopsis;
        $[38] = t22;
    } else {
        t22 = $[38];
    }
    let t23;
    let t24;
    if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = {
            scale: 1.03
        };
        t24 = {
            scale: 0.97
        };
        $[39] = t23;
        $[40] = t24;
    } else {
        t23 = $[39];
        t24 = $[40];
    }
    let t25;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
            whileHover: t23,
            whileTap: t24,
            className: "flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-amber-500/20 cursor-pointer",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                    className: "w-4 h-4 fill-slate-950"
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
                    lineNumber: 215,
                    columnNumber: 268
                }, this),
                " Watch Trailer"
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 215,
            columnNumber: 11
        }, this);
        $[41] = t25;
    } else {
        t25 = $[41];
    }
    let t26;
    let t27;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = {
            scale: 1.03
        };
        t27 = {
            scale: 0.97
        };
        $[42] = t26;
        $[43] = t27;
    } else {
        t26 = $[42];
        t27 = $[43];
    }
    const t28 = `flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer backdrop-blur-md ${isWatchlisted ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-slate-800/80 hover:bg-slate-700/80 text-white border-slate-700/60"}`;
    const t29 = `w-4 h-4 ${isWatchlisted ? "fill-amber-400" : ""}`;
    let t30;
    if ($[44] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
            className: t29
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        $[44] = t29;
        $[45] = t30;
    } else {
        t30 = $[45];
    }
    const t31 = isWatchlisted ? "In Watchlist" : "Add to Watchlist";
    let t32;
    if ($[46] !== onToggleWatchlist || $[47] !== t28 || $[48] !== t30 || $[49] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
            whileHover: t26,
            whileTap: t27,
            onClick: onToggleWatchlist,
            className: t28,
            children: [
                t30,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        $[46] = onToggleWatchlist;
        $[47] = t28;
        $[48] = t30;
        $[49] = t31;
        $[50] = t32;
    } else {
        t32 = $[50];
    }
    let t33;
    let t34;
    if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = {
            scale: 1.05
        };
        t34 = {
            scale: 0.95
        };
        $[51] = t33;
        $[52] = t34;
    } else {
        t33 = $[51];
        t34 = $[52];
    }
    const t35 = `p-3 rounded-xl border backdrop-blur-md transition-colors cursor-pointer ${isLiked ? "bg-rose-500/20 border-rose-500 text-rose-500" : "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border-slate-700/60"}`;
    const t36 = `w-4 h-4 ${isLiked ? "fill-rose-500" : ""}`;
    let t37;
    if ($[53] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: t36
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 276,
            columnNumber: 11
        }, this);
        $[53] = t36;
        $[54] = t37;
    } else {
        t37 = $[54];
    }
    let t38;
    if ($[55] !== onToggleLike || $[56] !== t35 || $[57] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
            whileHover: t33,
            whileTap: t34,
            onClick: onToggleLike,
            className: t35,
            "aria-label": "Favorite movie",
            children: t37
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 284,
            columnNumber: 11
        }, this);
        $[55] = onToggleLike;
        $[56] = t35;
        $[57] = t37;
        $[58] = t38;
    } else {
        t38 = $[58];
    }
    let t39;
    if ($[59] !== t32 || $[60] !== t38) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 pt-2",
            children: [
                t25,
                t32,
                t38
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[59] = t32;
        $[60] = t38;
        $[61] = t39;
    } else {
        t39 = $[61];
    }
    let t40;
    if ($[62] !== t10 || $[63] !== t21 || $[64] !== t22 || $[65] !== t39 || $[66] !== t9) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 space-y-4 text-white",
            children: [
                t9,
                t10,
                t21,
                t22,
                t39
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 303,
            columnNumber: 11
        }, this);
        $[62] = t10;
        $[63] = t21;
        $[64] = t22;
        $[65] = t39;
        $[66] = t9;
        $[67] = t40;
    } else {
        t40 = $[67];
    }
    let t41;
    if ($[68] !== t40 || $[69] !== t7) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-8",
            children: [
                t7,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 315,
            columnNumber: 11
        }, this);
        $[68] = t40;
        $[69] = t7;
        $[70] = t41;
    } else {
        t41 = $[70];
    }
    let t42;
    if ($[71] !== t2 || $[72] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-2xl transition-colors duration-300",
            children: [
                t2,
                t3,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
            lineNumber: 324,
            columnNumber: 11
        }, this);
        $[71] = t2;
        $[72] = t41;
        $[73] = t42;
    } else {
        t42 = $[73];
    }
    return t42;
}
_c = MovieDetailHero;
function _MovieDetailHeroMovieGenresMap(genre) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider",
        children: genre
    }, genre, false, {
        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx",
        lineNumber: 334,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "MovieDetailHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MovieDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/thumbs-up.mjs [app-client] (ecmascript) <export default as ThumbsUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieDetailHero$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/components/MovieDetailHero.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieCastList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/components/MovieCastList.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieReviewStats$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieReviewForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$SimilarMovies$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ThemeToggle.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const MOCK_MOVIE_DETAIL = {
    id: "stellar-requiem",
    title: "Stellar Requiem",
    genres: [
        "SCI-FI",
        "DRAMA"
    ],
    rating: 8.7,
    reviewCount: 314,
    year: 2024,
    duration: "2h 32m",
    language: "English",
    director: "Jane Doe",
    synopsis: "When a decaying star threatens to collapse an entire solar system, Commander Carter leads humanity's most daring mission across the fabric of spacetime, confronting both the infinite expanse and the limits of human will.",
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80",
    backdropUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1200&auto=format&fit=crop&q=80",
    ratingBreakdown: [
        {
            stars: 5,
            count: 210
        },
        {
            stars: 4,
            count: 70
        },
        {
            stars: 3,
            count: 20
        },
        {
            stars: 2,
            count: 10
        },
        {
            stars: 1,
            count: 4
        }
    ],
    cast: [
        {
            id: "1",
            name: "Michael Hathaway",
            role: "Commander Carter",
            avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"
        },
        {
            id: "2",
            name: "Elena Ross",
            role: "Dr. Tahlia Vance",
            avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200"
        },
        {
            id: "3",
            name: "Marcus Garfield",
            role: "Agent Hayes",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
        },
        {
            id: "4",
            name: "Sophia Schmidt",
            role: "Emily Carter",
            avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
        },
        {
            id: "5",
            name: "Aarav Patel",
            role: "Pilot Thorne",
            avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200"
        },
        {
            id: "6",
            name: "Fiona Mitchell",
            role: "Station AI voice",
            avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200"
        }
    ],
    reviews: [
        {
            id: "r1",
            author: "CinephileMaya",
            avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
            rating: 5,
            date: "Oct 18, 2024",
            comment: "An absolute masterpiece of modern sci-fi. The cinematography is breathtaking, and the performances carry genuine emotion throughout the entire cast.",
            likes: 1250
        },
        {
            id: "r2",
            author: "FilmBuff99",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
            rating: 4.8,
            date: "Oct 19, 2024",
            comment: "Visually stunning with a deeply emotional narrative. The third act is particularly powerful — easily one of the year's best.",
            likes: 870
        },
        {
            id: "r3",
            author: "CritiqueWatcher",
            avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
            rating: 4.5,
            date: "Oct 20, 2024",
            comment: "Great performances carry a somewhat predictable story. Still absolutely worth watching for the visual craftsmanship on display.",
            likes: 512
        }
    ],
    similarMovies: [
        {
            id: "s1",
            title: "Kobe's Collapse",
            year: 2024,
            rating: 7.2,
            posterUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400"
        },
        {
            id: "s2",
            title: "The Wandering Moon",
            year: 2023,
            rating: 8.1,
            posterUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=400"
        },
        {
            id: "s3",
            title: "Dark Horizon",
            year: 2021,
            rating: 7.8,
            posterUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
        },
        {
            id: "s4",
            title: "Shadows in Panthera",
            year: 2022,
            rating: 8.3,
            posterUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
        },
        {
            id: "s5",
            title: "Midnight Resonance",
            year: 2024,
            rating: 7.6,
            posterUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400"
        },
        {
            id: "s6",
            title: "The Last Orbit",
            year: 2020,
            rating: 6.9,
            posterUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"
        }
    ]
};
function MovieDetailPage(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(34);
    if ($[0] !== "56661ec18c4144dd359510860db3b5d18dec1b162b996d8d834a312e57aa9043") {
        for(let $i = 0; $i < 34; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "56661ec18c4144dd359510860db3b5d18dec1b162b996d8d834a312e57aa9043";
    }
    const { initialMovie: t1 } = t0;
    const initialMovie = t1 === undefined ? MOCK_MOVIE_DETAIL : t1;
    const [movie, setMovie] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialMovie);
    const [isWatchlisted, setIsWatchlisted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLiked, setIsLiked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t2;
    let t3;
    if ($[1] !== initialMovie) {
        t2 = ({
            "MovieDetailPage[useEffect()]": ()=>{
                setMovie(initialMovie);
            }
        })["MovieDetailPage[useEffect()]"];
        t3 = [
            initialMovie
        ];
        $[1] = initialMovie;
        $[2] = t2;
        $[3] = t3;
    } else {
        t2 = $[2];
        t3 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "MovieDetailPage[handleAddReview]": (data)=>{
                const newReview = {
                    id: `r-${Date.now()}`,
                    author: "You",
                    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
                    rating: data.rating,
                    date: "Just now",
                    comment: data.comment,
                    likes: 0
                };
                setMovie({
                    "MovieDetailPage[handleAddReview > setMovie()]": (prev)=>({
                            ...prev,
                            reviews: [
                                newReview,
                                ...prev.reviews
                            ],
                            reviewCount: prev.reviewCount + 1
                        })
                }["MovieDetailPage[handleAddReview > setMovie()]"]);
            }
        })["MovieDetailPage[handleAddReview]"];
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    const handleAddReview = t4;
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between max-w-7xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-xl font-bold tracking-tight text-amber-500 flex items-center gap-2",
                    children: "CineVerse"
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                    lineNumber: 198,
                    columnNumber: 79
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                    lineNumber: 198,
                    columnNumber: 181
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 198,
            columnNumber: 10
        }, this);
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    let t7;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "MovieDetailPage[<MovieDetailHero>.onToggleWatchlist]": ()=>setIsWatchlisted(_MovieDetailPageMovieDetailHeroOnToggleWatchlistSetIsWatchlisted)
        })["MovieDetailPage[<MovieDetailHero>.onToggleWatchlist]"];
        t7 = ({
            "MovieDetailPage[<MovieDetailHero>.onToggleLike]": ()=>setIsLiked(_MovieDetailPageMovieDetailHeroOnToggleLikeSetIsLiked)
        })["MovieDetailPage[<MovieDetailHero>.onToggleLike]"];
        $[6] = t6;
        $[7] = t7;
    } else {
        t6 = $[6];
        t7 = $[7];
    }
    let t8;
    if ($[8] !== isLiked || $[9] !== isWatchlisted || $[10] !== movie) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieDetailHero$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieDetailHero"], {
            movie: movie,
            isWatchlisted: isWatchlisted,
            isLiked: isLiked,
            onToggleWatchlist: t6,
            onToggleLike: t7
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 220,
            columnNumber: 10
        }, this);
        $[8] = isLiked;
        $[9] = isWatchlisted;
        $[10] = movie;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] !== movie.cast) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieCastList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieCastList"], {
            cast: movie.cast
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 230,
            columnNumber: 10
        }, this);
        $[12] = movie.cast;
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "w-1.5 h-5 bg-amber-500 rounded-full"
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                    lineNumber: 238,
                    columnNumber: 100
                }, this),
                " Reviews"
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 238,
            columnNumber: 11
        }, this);
        $[14] = t10;
    } else {
        t10 = $[14];
    }
    let t11;
    if ($[15] !== movie.rating || $[16] !== movie.ratingBreakdown || $[17] !== movie.reviewCount) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieReviewStats$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieReviewStats"], {
            overallRating: movie.rating,
            totalReviews: movie.reviewCount,
            breakdown: movie.ratingBreakdown
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 245,
            columnNumber: 11
        }, this);
        $[15] = movie.rating;
        $[16] = movie.ratingBreakdown;
        $[17] = movie.reviewCount;
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    let t12;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$MovieReviewForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieReviewForm"], {
            onSubmitReview: handleAddReview
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 255,
            columnNumber: 11
        }, this);
        $[19] = t12;
    } else {
        t12 = $[19];
    }
    let t13;
    if ($[20] !== movie.reviews) {
        t13 = movie.reviews.map(_MovieDetailPageMovieReviewsMap);
        $[20] = movie.reviews;
        $[21] = t13;
    } else {
        t13 = $[21];
    }
    let t14;
    if ($[22] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3",
            children: t13
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 270,
            columnNumber: 11
        }, this);
        $[22] = t13;
        $[23] = t14;
    } else {
        t14 = $[23];
    }
    let t15;
    if ($[24] !== t11 || $[25] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "space-y-6",
            children: [
                t10,
                t11,
                t12,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 278,
            columnNumber: 11
        }, this);
        $[24] = t11;
        $[25] = t14;
        $[26] = t15;
    } else {
        t15 = $[26];
    }
    let t16;
    if ($[27] !== movie.similarMovies) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$components$2f$SimilarMovies$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SimilarMovies"], {
            movies: movie.similarMovies
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 287,
            columnNumber: 11
        }, this);
        $[27] = movie.similarMovies;
        $[28] = t16;
    } else {
        t16 = $[28];
    }
    let t17;
    if ($[29] !== t15 || $[30] !== t16 || $[31] !== t8 || $[32] !== t9) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-slate-50 dark:bg-[#090b10] text-slate-900 dark:text-slate-100 transition-colors duration-300 p-4 sm:p-8 space-y-10",
            children: [
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "max-w-7xl mx-auto space-y-10",
                    children: [
                        t8,
                        t9,
                        t15,
                        t16
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                    lineNumber: 295,
                    columnNumber: 163
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
            lineNumber: 295,
            columnNumber: 11
        }, this);
        $[29] = t15;
        $[30] = t16;
        $[31] = t8;
        $[32] = t9;
        $[33] = t17;
    } else {
        t17 = $[33];
    }
    return t17;
}
_s(MovieDetailPage, "lqtQps25CbRvim0yN5uuH8rsv2M=");
_c = MovieDetailPage;
function _MovieDetailPageMovieReviewsMap(review) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-5 rounded-2xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs space-y-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: review.avatarUrl,
                                alt: review.author,
                                className: "w-8 h-8 rounded-full object-cover"
                            }, void 0, false, {
                                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                                lineNumber: 307,
                                columnNumber: 250
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-bold text-slate-900 dark:text-white",
                                        children: review.author
                                    }, void 0, false, {
                                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                                        lineNumber: 307,
                                        columnNumber: 351
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] text-slate-500 dark:text-slate-400",
                                        children: review.date
                                    }, void 0, false, {
                                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                                        lineNumber: 307,
                                        columnNumber: 434
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                                lineNumber: 307,
                                columnNumber: 346
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                        lineNumber: 307,
                        columnNumber: 209
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg",
                        children: [
                            "★ ",
                            review.rating
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                        lineNumber: 307,
                        columnNumber: 525
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                lineNumber: 307,
                columnNumber: 158
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-slate-700 dark:text-slate-300 leading-relaxed",
                children: review.comment
            }, void 0, false, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                lineNumber: 307,
                columnNumber: 669
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-1 text-[11px] text-slate-400 pt-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__["ThumbsUp"], {
                        className: "w-3 h-3"
                    }, void 0, false, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                        lineNumber: 307,
                        columnNumber: 836
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: review.likes
                    }, void 0, false, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                        lineNumber: 307,
                        columnNumber: 868
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
                lineNumber: 307,
                columnNumber: 763
            }, this)
        ]
    }, review.id, true, {
        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieDetailPage.tsx",
        lineNumber: 307,
        columnNumber: 10
    }, this);
}
function _MovieDetailPageMovieDetailHeroOnToggleLikeSetIsLiked(prev_1) {
    return !prev_1;
}
function _MovieDetailPageMovieDetailHeroOnToggleWatchlistSetIsWatchlisted(prev_0) {
    return !prev_0;
}
var _c;
__turbopack_context__.k.register(_c, "MovieDetailPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieReviewForm",
    ()=>MovieReviewForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@hookform/resolvers/zod/dist/zod.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/feature/movies/components/movieDetail/schema.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function MovieReviewForm(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(34);
    if ($[0] !== "cff7af1eb60f66cccceba496e8dba4026d5e4bd5e05500a48e7777fc4c32429e") {
        for(let $i = 0; $i < 34; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cff7af1eb60f66cccceba496e8dba4026d5e4bd5e05500a48e7777fc4c32429e";
    }
    const { onSubmitReview, isSubmitting } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            resolver: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zodResolver"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$feature$2f$movies$2f$components$2f$movieDetail$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reviewSchema"]),
            defaultValues: {
                rating: 5,
                comment: ""
            }
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const { register, handleSubmit, control, reset, formState: t2 } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useForm"])(t1);
    const { errors } = t2;
    let t3;
    if ($[2] !== onSubmitReview || $[3] !== reset) {
        t3 = ({
            "MovieReviewForm[handleFormSubmit]": (data)=>{
                onSubmitReview(data);
                reset();
            }
        })["MovieReviewForm[handleFormSubmit]"];
        $[2] = onSubmitReview;
        $[3] = reset;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const handleFormSubmit = t3;
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-base font-bold text-slate-900 dark:text-white",
            children: "Write a Review"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== handleFormSubmit || $[7] !== handleSubmit) {
        t5 = handleSubmit(handleFormSubmit);
        $[6] = handleFormSubmit;
        $[7] = handleSubmit;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "block text-xs text-slate-500 dark:text-slate-400 mb-2",
            children: "Your Score"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] !== control) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Controller"], {
            name: "rating",
            control: control,
            render: _MovieReviewFormControllerRender
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 87,
            columnNumber: 10
        }, this);
        $[10] = control;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== errors.rating) {
        t8 = errors.rating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-rose-500 mt-1",
            children: errors.rating.message
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 95,
            columnNumber: 27
        }, this);
        $[12] = errors.rating;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t7 || $[15] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t6,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 103,
            columnNumber: 10
        }, this);
        $[14] = t7;
        $[15] = t8;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== register) {
        t10 = register("comment");
        $[17] = register;
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== t10) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
            ...t10,
            rows: 4,
            placeholder: "Share your thoughts about this film...",
            className: "w-full rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-amber-500 transition-colors resize-none"
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[19] = t10;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== errors.comment) {
        t12 = errors.comment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-rose-500 mt-1",
            children: errors.comment.message
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 128,
            columnNumber: 29
        }, this);
        $[21] = errors.comment;
        $[22] = t12;
    } else {
        t12 = $[22];
    }
    let t13;
    if ($[23] !== t11 || $[24] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t11,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 136,
            columnNumber: 11
        }, this);
        $[23] = t11;
        $[24] = t12;
        $[25] = t13;
    } else {
        t13 = $[25];
    }
    const t14 = isSubmitting ? "Submitting..." : "Submit Review";
    let t15;
    if ($[26] !== isSubmitting || $[27] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            disabled: isSubmitting,
            className: "px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer",
            children: t14
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 146,
            columnNumber: 11
        }, this);
        $[26] = isSubmitting;
        $[27] = t14;
        $[28] = t15;
    } else {
        t15 = $[28];
    }
    let t16;
    if ($[29] !== t13 || $[30] !== t15 || $[31] !== t5 || $[32] !== t9) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6 rounded-3xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs space-y-4",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: t5,
                    className: "space-y-4",
                    children: [
                        t9,
                        t13,
                        t15
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
                    lineNumber: 155,
                    columnNumber: 147
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
            lineNumber: 155,
            columnNumber: 11
        }, this);
        $[29] = t13;
        $[30] = t15;
        $[31] = t5;
        $[32] = t9;
        $[33] = t16;
    } else {
        t16 = $[33];
    }
    return t16;
}
_s(MovieReviewForm, "iyG7+mLvCaYxXMeHPBt+VnEh9EQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useForm"]
    ];
});
_c = MovieReviewForm;
function _MovieReviewFormControllerRender(t0) {
    const { field } = t0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-1",
        children: [
            1,
            2,
            3,
            4,
            5
        ].map({
            "MovieReviewForm[<Controller>.render > (anonymous)()]": (star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "MovieReviewForm[<Controller>.render > (anonymous)() > <button>.onClick]": ()=>field.onChange(star)
                    }["MovieReviewForm[<Controller>.render > (anonymous)() > <button>.onClick]"],
                    className: "p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                        className: `w-5 h-5 ${star <= field.value ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-700"}`
                    }, void 0, false, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
                        lineNumber: 173,
                        columnNumber: 168
                    }, this)
                }, star, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
                    lineNumber: 171,
                    columnNumber: 71
                }, this)
        }["MovieReviewForm[<Controller>.render > (anonymous)()]"])
    }, void 0, false, {
        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewForm.tsx",
        lineNumber: 170,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "MovieReviewForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieReviewStats",
    ()=>MovieReviewStats
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
"use client";
;
;
;
function MovieReviewStats(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "63b3059e2deae66986cbf18f53217cae5e69804a4c79d931824daf5dd3646877") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "63b3059e2deae66986cbf18f53217cae5e69804a4c79d931824daf5dd3646877";
    }
    const { overallRating, totalReviews, breakdown } = t0;
    let t1;
    if ($[1] !== overallRating) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-6xl font-serif font-extrabold text-amber-500",
            children: overallRating
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
            lineNumber: 26,
            columnNumber: 10
        }, this);
        $[1] = overallRating;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 my-2",
            children: [
                ...Array(5)
            ].map(_MovieReviewStatsAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
            lineNumber: 34,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== totalReviews) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-slate-500 dark:text-slate-400",
            children: [
                totalReviews,
                " reviews"
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[4] = totalReviews;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== t1 || $[7] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 pb-6 md:pb-0",
            children: [
                t1,
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
            lineNumber: 49,
            columnNumber: 10
        }, this);
        $[6] = t1;
        $[7] = t3;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== breakdown || $[10] !== totalReviews) {
        let t6;
        if ($[12] !== totalReviews) {
            t6 = ({
                "MovieReviewStats[breakdown.map()]": (item)=>{
                    const percentage = totalReviews > 0 ? item.count / totalReviews * 100 : 0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-3 text-right font-medium text-slate-600 dark:text-slate-400",
                                children: item.stars
                            }, void 0, false, {
                                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
                                lineNumber: 63,
                                columnNumber: 84
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full bg-amber-500 rounded-full transition-all duration-500",
                                    style: {
                                        width: `${percentage}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
                                    lineNumber: 63,
                                    columnNumber: 271
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
                                lineNumber: 63,
                                columnNumber: 183
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-6 text-slate-400 text-right",
                                children: item.count
                            }, void 0, false, {
                                fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
                                lineNumber: 65,
                                columnNumber: 26
                            }, this)
                        ]
                    }, item.stars, true, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
                        lineNumber: 63,
                        columnNumber: 18
                    }, this);
                }
            })["MovieReviewStats[breakdown.map()]"];
            $[12] = totalReviews;
            $[13] = t6;
        } else {
            t6 = $[13];
        }
        t5 = breakdown.map(t6);
        $[9] = breakdown;
        $[10] = totalReviews;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[14] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "md:col-span-2 flex flex-col justify-center space-y-2",
            children: t5
        }, void 0, false, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
            lineNumber: 82,
            columnNumber: 10
        }, this);
        $[14] = t5;
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    let t7;
    if ($[16] !== t4 || $[17] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-3xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs",
            children: [
                t4,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[16] = t4;
        $[17] = t6;
        $[18] = t7;
    } else {
        t7 = $[18];
    }
    return t7;
}
_c = MovieReviewStats;
function _MovieReviewStatsAnonymous(_, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
        className: "w-4 h-4 fill-amber-400 text-amber-400"
    }, i, false, {
        fileName: "[project]/src/feature/movies/components/movieDetail/components/MovieReviewStats.tsx",
        lineNumber: 100,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "MovieReviewStats");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SimilarMovies",
    ()=>SimilarMovies
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
"use client";
;
;
;
;
function SimilarMovies(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "6b88e515f456b756ac9156526e09f47b951d487e7a4c574b07724089280439a0") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b88e515f456b756ac9156526e09f47b951d487e7a4c574b07724089280439a0";
    }
    const { movies } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "w-1.5 h-5 bg-amber-500 rounded-full"
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                    lineNumber: 26,
                    columnNumber: 99
                }, this),
                " Similar Movies"
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
            lineNumber: 26,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== movies) {
        t2 = movies.map(_SimilarMoviesMoviesMap);
        $[2] = movies;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "space-y-4",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4",
                    children: t2
                }, void 0, false, {
                    fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                    lineNumber: 41,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[4] = t2;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    return t3;
}
_c = SimilarMovies;
function _SimilarMoviesMoviesMap(movie, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            y: 15
        },
        animate: {
            opacity: 1,
            y: 0
        },
        transition: {
            delay: index * 0.05,
            duration: 0.3
        },
        className: "group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-slate-900 cursor-pointer shadow-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "aspect-[2/3] w-full overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: movie.posterUrl,
                        alt: movie.title,
                        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    }, void 0, false, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                        lineNumber: 59,
                        columnNumber: 201
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950/80 text-amber-400 text-[11px] font-bold backdrop-blur-md",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                className: "w-3 h-3 fill-amber-400"
                            }, void 0, false, {
                                fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                                lineNumber: 59,
                                columnNumber: 499
                            }, this),
                            movie.rating
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                        lineNumber: 59,
                        columnNumber: 343
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                lineNumber: 59,
                columnNumber: 148
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-3 bg-white dark:bg-[#12151f]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-amber-500 transition-colors",
                        children: movie.title
                    }, void 0, false, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                        lineNumber: 59,
                        columnNumber: 616
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] text-slate-500 dark:text-slate-400 mt-0.5",
                        children: movie.year
                    }, void 0, false, {
                        fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                        lineNumber: 59,
                        columnNumber: 753
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
                lineNumber: 59,
                columnNumber: 568
            }, this)
        ]
    }, movie.id, true, {
        fileName: "[project]/src/feature/movies/components/movieDetail/components/SimilarMovies.tsx",
        lineNumber: 50,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "SimilarMovies");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/components/movieDetail/schema.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reviewSchema",
    ()=>reviewSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z>");
;
const reviewSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    rating: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(1, "Rating must be at least 1 star").max(5, "Rating cannot exceed 5 stars"),
    comment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(10, "Your review must be at least 10 characters long.").max(500, "Review cannot exceed 500 characters.")
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/features/movies/data/initialMovies.data.ts
__turbopack_context__.s([
    "INITIAL_MOVIES",
    ()=>INITIAL_MOVIES
]);
const INITIAL_MOVIES = [
    {
        id: 'm-1',
        title: 'Stellar Requiem',
        director: 'Christopher Nolan',
        year: 2024,
        rating: 8.7,
        genre: 'Sci-Fi',
        language: 'English',
        duration: '2h 45m',
        posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'A deep-space expedition to the edge of a dying galaxy unveils secrets that could either save humanity or shatter reality itself.'
    },
    {
        id: 'm-2',
        title: 'Shadow Protocol',
        director: 'Denis Villeneuve',
        year: 2024,
        rating: 8.1,
        genre: 'Action',
        language: 'English',
        duration: '2h 11m',
        posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'A rogue intelligence agent uncovers a clandestine network threatening world leadership from within the shadows.'
    },
    {
        id: 'm-3',
        title: 'The Wandering Glass',
        director: 'Guillermo del Toro',
        year: 2023,
        rating: 8.9,
        genre: 'Fantasy',
        language: 'Spanish',
        duration: '2h 05m',
        posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'An ancient mirror found in a subterranean vault opens portals to forgotten realms and lost memories.'
    },
    {
        id: 'm-4',
        title: 'Crimson Harbinger',
        director: 'Ridley Scott',
        year: 2024,
        rating: 8.4,
        genre: 'Thriller',
        language: 'English',
        duration: '2h 20m',
        posterUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'Detectives race against time as a mysterious figure leaves cryptic technological puzzles across a neon-lit metropolis.'
    },
    {
        id: 'm-5',
        title: 'Quantum Fracture',
        director: 'Alex Garland',
        year: 2023,
        rating: 8.2,
        genre: 'Sci-Fi',
        language: 'English',
        duration: '1h 58m',
        posterUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'When a particle accelerator test tears alternate realities open, a group of scientists must stabilize the rift before timeline collapse.'
    },
    {
        id: 'm-6',
        title: 'The Glass Garden',
        director: 'Makoto Shinkai',
        year: 2022,
        rating: 8.5,
        genre: 'Drama',
        language: 'Japanese',
        duration: '1h 42m',
        posterUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'Two strangers communicate through notes left in a botanical conservatory across parallel timelines.'
    },
    {
        id: 'm-7',
        title: 'Fracture Point',
        director: 'David Fincher',
        year: 2023,
        rating: 8.3,
        genre: 'Crime',
        language: 'English',
        duration: '2h 15m',
        posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'A high-stakes psychological thriller following a forensic analyst investigating a pattern of unexplainable crimes.'
    },
    {
        id: 'm-8',
        title: 'The Neon Meridian',
        director: 'Nicolas Winding Refn',
        year: 2024,
        rating: 7.9,
        genre: 'Action',
        language: 'French',
        duration: '1h 50m',
        posterUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
        backdropUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1600&auto=format&fit=crop',
        synopsis: 'A getaway driver gets entangled in an underground syndicate war under the glowing lights of future Tokyo.'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/feature/movies/hooks/useMoviesFilter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useMoviesFilter",
    ()=>useMoviesFilter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useMoviesFilter(initialMovies, t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(41);
    if ($[0] !== "809be66157ebf9a1f5b369753d4e2f508ca50d302fd108cfef81b73a5fa95cd8") {
        for(let $i = 0; $i < 41; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "809be66157ebf9a1f5b369753d4e2f508ca50d302fd108cfef81b73a5fa95cd8";
    }
    const itemsPerPage = t0 === undefined ? 10 : t0;
    const [moviesList, setMoviesList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialMovies);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [selectedGenre, setSelectedGenre] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All Genres");
    const [selectedYear, setSelectedYear] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All Years");
    const [selectedLang, setSelectedLang] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All Languages");
    const [minRating, setMinRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Highest Rated");
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    let t1;
    if ($[1] !== minRating || $[2] !== moviesList || $[3] !== searchQuery || $[4] !== selectedGenre || $[5] !== selectedLang || $[6] !== selectedYear || $[7] !== sortBy) {
        let t2;
        if ($[9] !== minRating || $[10] !== searchQuery || $[11] !== selectedGenre || $[12] !== selectedLang || $[13] !== selectedYear) {
            t2 = ({
                "useMoviesFilter[moviesList.filter()]": (movie)=>{
                    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) || movie.director.toLowerCase().includes(searchQuery.toLowerCase()) || movie.genre.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesGenre = selectedGenre === "All Genres" || movie.genre === selectedGenre;
                    const matchesYear = selectedYear === "All Years" || movie.year.toString() === selectedYear;
                    const matchesLang = selectedLang === "All Languages" || movie.language === selectedLang;
                    const matchesRating = movie.rating >= minRating;
                    return matchesSearch && matchesGenre && matchesYear && matchesLang && matchesRating;
                }
            })["useMoviesFilter[moviesList.filter()]"];
            $[9] = minRating;
            $[10] = searchQuery;
            $[11] = selectedGenre;
            $[12] = selectedLang;
            $[13] = selectedYear;
            $[14] = t2;
        } else {
            t2 = $[14];
        }
        let t3;
        if ($[15] !== sortBy) {
            t3 = ({
                "useMoviesFilter[(anonymous)()]": (a, b)=>{
                    if (sortBy === "Highest Rated") {
                        return b.rating - a.rating;
                    }
                    if (sortBy === "Release Year (Newest)") {
                        return b.year - a.year;
                    }
                    if (sortBy === "Release Year (Oldest)") {
                        return a.year - b.year;
                    }
                    if (sortBy === "Title (A-Z)") {
                        return a.title.localeCompare(b.title);
                    }
                    return 0;
                }
            })["useMoviesFilter[(anonymous)()]"];
            $[15] = sortBy;
            $[16] = t3;
        } else {
            t3 = $[16];
        }
        t1 = moviesList.filter(t2).sort(t3);
        $[1] = minRating;
        $[2] = moviesList;
        $[3] = searchQuery;
        $[4] = selectedGenre;
        $[5] = selectedLang;
        $[6] = selectedYear;
        $[7] = sortBy;
        $[8] = t1;
    } else {
        t1 = $[8];
    }
    const filteredMovies = t1;
    const totalPages = Math.ceil(filteredMovies.length / itemsPerPage) || 1;
    const startIdx = (currentPage - 1) * itemsPerPage;
    let t2;
    if ($[17] !== filteredMovies || $[18] !== itemsPerPage || $[19] !== startIdx) {
        t2 = filteredMovies.slice(startIdx, startIdx + itemsPerPage);
        $[17] = filteredMovies;
        $[18] = itemsPerPage;
        $[19] = startIdx;
        $[20] = t2;
    } else {
        t2 = $[20];
    }
    const paginatedMovies = t2;
    let t3;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "useMoviesFilter[useEffect()]": ()=>{
                setCurrentPage(1);
            }
        })["useMoviesFilter[useEffect()]"];
        $[21] = t3;
    } else {
        t3 = $[21];
    }
    let t4;
    if ($[22] !== minRating || $[23] !== searchQuery || $[24] !== selectedGenre || $[25] !== selectedLang || $[26] !== selectedYear || $[27] !== sortBy) {
        t4 = [
            searchQuery,
            selectedGenre,
            selectedYear,
            selectedLang,
            minRating,
            sortBy
        ];
        $[22] = minRating;
        $[23] = searchQuery;
        $[24] = selectedGenre;
        $[25] = selectedLang;
        $[26] = selectedYear;
        $[27] = sortBy;
        $[28] = t4;
    } else {
        t4 = $[28];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t4);
    let t5;
    if ($[29] !== currentPage || $[30] !== filteredMovies || $[31] !== minRating || $[32] !== moviesList || $[33] !== paginatedMovies || $[34] !== searchQuery || $[35] !== selectedGenre || $[36] !== selectedLang || $[37] !== selectedYear || $[38] !== sortBy || $[39] !== totalPages) {
        t5 = {
            moviesList,
            setMoviesList,
            searchQuery,
            setSearchQuery,
            selectedGenre,
            setSelectedGenre,
            selectedYear,
            setSelectedYear,
            selectedLang,
            setSelectedLang,
            minRating,
            setMinRating,
            sortBy,
            setSortBy,
            currentPage,
            setCurrentPage,
            totalPages,
            filteredMovies,
            paginatedMovies
        };
        $[29] = currentPage;
        $[30] = filteredMovies;
        $[31] = minRating;
        $[32] = moviesList;
        $[33] = paginatedMovies;
        $[34] = searchQuery;
        $[35] = selectedGenre;
        $[36] = selectedLang;
        $[37] = selectedYear;
        $[38] = sortBy;
        $[39] = totalPages;
        $[40] = t5;
    } else {
        t5 = $[40];
    }
    return t5;
}
_s(useMoviesFilter, "DB0t/fM1MsyLy8mdOiMpQomUi6A=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_02ic7bm._.js.map