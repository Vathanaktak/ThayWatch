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
(()=>{
    const e = new Error("Cannot find module '@/features/movies/components/Header'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
(()=>{
    const e = new Error("Cannot find module '@/features/movies/components/MovieFilterBar'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
(()=>{
    const e = new Error("Cannot find module '@/features/movies/components/MovieGrid'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
(()=>{
    const e = new Error("Cannot find module '@/features/movies/components/MoviePagination'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
(()=>{
    const e = new Error("Cannot find module '@/features/movies/hooks/useMoviesFilter'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
(()=>{
    const e = new Error("Cannot find module '@/features/movies/data/initialMovies.data'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(64);
    if ($[0] !== "7d215851de6a78511176346f4c81450b237664aef18462463b0f2d9ce48dbd68") {
        for(let $i = 0; $i < 64; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7d215851de6a78511176346f4c81450b237664aef18462463b0f2d9ce48dbd68";
    }
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dark");
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [favorites, setFavorites] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const [, setSelectedMovie] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const isDark = theme === "dark";
    const { moviesList, searchQuery, setSearchQuery, selectedGenre, setSelectedGenre, selectedYear, setSelectedYear, selectedLang, setSelectedLang, minRating, setMinRating, sortBy, setSortBy, currentPage, setCurrentPage, totalPages, filteredMovies, paginatedMovies } = useMoviesFilter(INITIAL_MOVIES);
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "CineVerseApp[toggleTheme]": ()=>setTheme(_CineVerseAppToggleThemeSetTheme)
        })["CineVerseApp[toggleTheme]"];
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const toggleTheme = t1;
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "CineVerseApp[toggleFavorite]": (movieId, e)=>{
                e.stopPropagation();
                setFavorites({
                    "CineVerseApp[toggleFavorite > setFavorites()]": (prev_0)=>prev_0.includes(movieId) ? prev_0.filter({
                            "CineVerseApp[toggleFavorite > setFavorites() > prev_0.filter()]": (id)=>id !== movieId
                        }["CineVerseApp[toggleFavorite > setFavorites() > prev_0.filter()]"]) : [
                            ...prev_0,
                            movieId
                        ]
                }["CineVerseApp[toggleFavorite > setFavorites()]"]);
            }
        })["CineVerseApp[toggleFavorite]"];
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const toggleFavorite = t2;
    const themeClasses = isDark ? "bg-[#090a0f] text-slate-100 selection:bg-amber-500/30 selection:text-amber-300" : "bg-slate-50 text-slate-900 selection:bg-amber-400 selection:text-amber-950";
    const t3 = `min-h-screen font-sans transition-colors duration-300 ${themeClasses}`;
    let t4;
    if ($[4] !== isDark) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
            isDark: isDark,
            onToggleTheme: toggleTheme,
            onOpenAddModal: _CineVerseAppHeaderOnOpenAddModal,
            onOpenArchInspector: _CineVerseAppHeaderOnOpenArchInspector
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 82,
            columnNumber: 10
        }, this);
        $[4] = isDark;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Movies"
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] !== filteredMovies.length) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3",
            children: [
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs sm:text-sm font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20",
                    children: [
                        filteredMovies.length,
                        " films found"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/movies/page.tsx",
                    lineNumber: 97,
                    columnNumber: 105
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 97,
            columnNumber: 10
        }, this);
        $[7] = filteredMovies.length;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    const t7 = `mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`;
    let t8;
    if ($[9] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t7,
            children: "Discover, filter, and review top cinematic blockbusters and independent masterpieces."
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 106,
            columnNumber: 10
        }, this);
        $[9] = t7;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    let t9;
    if ($[11] !== t6 || $[12] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t6,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 114,
            columnNumber: 10
        }, this);
        $[11] = t6;
        $[12] = t8;
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    const t10 = `px-3 py-1.5 rounded-lg border ${isDark ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"}`;
    let t11;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-slate-500",
            children: "Bookmarks:"
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    let t12;
    if ($[15] !== favorites.length) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-bold text-amber-400",
            children: favorites.length
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 131,
            columnNumber: 11
        }, this);
        $[15] = favorites.length;
        $[16] = t12;
    } else {
        t12 = $[16];
    }
    let t13;
    if ($[17] !== t10 || $[18] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t10,
            children: [
                t11,
                " ",
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 139,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t12;
        $[19] = t13;
    } else {
        t13 = $[19];
    }
    const t14 = `px-3 py-1.5 rounded-lg border ${isDark ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"}`;
    let t15;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-slate-500",
            children: "Total Database:"
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[20] = t15;
    } else {
        t15 = $[20];
    }
    let t16;
    if ($[21] !== moviesList.length) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-bold text-amber-400",
            children: moviesList.length
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[21] = moviesList.length;
        $[22] = t16;
    } else {
        t16 = $[22];
    }
    let t17;
    if ($[23] !== t14 || $[24] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t14,
            children: [
                t15,
                " ",
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 164,
            columnNumber: 11
        }, this);
        $[23] = t14;
        $[24] = t16;
        $[25] = t17;
    } else {
        t17 = $[25];
    }
    let t18;
    if ($[26] !== t13 || $[27] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center space-x-4 text-xs",
            children: [
                t13,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[26] = t13;
        $[27] = t17;
        $[28] = t18;
    } else {
        t18 = $[28];
    }
    let t19;
    if ($[29] !== t18 || $[30] !== t9) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-800/40 gap-4",
            children: [
                t9,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 182,
            columnNumber: 11
        }, this);
        $[29] = t18;
        $[30] = t9;
        $[31] = t19;
    } else {
        t19 = $[31];
    }
    let t20;
    if ($[32] !== isDark || $[33] !== minRating || $[34] !== searchQuery || $[35] !== selectedGenre || $[36] !== selectedLang || $[37] !== selectedYear || $[38] !== setMinRating || $[39] !== setSearchQuery || $[40] !== setSelectedGenre || $[41] !== setSelectedLang || $[42] !== setSelectedYear || $[43] !== setSortBy || $[44] !== sortBy) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MovieFilterBar, {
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
            lineNumber: 191,
            columnNumber: 11
        }, this);
        $[32] = isDark;
        $[33] = minRating;
        $[34] = searchQuery;
        $[35] = selectedGenre;
        $[36] = selectedLang;
        $[37] = selectedYear;
        $[38] = setMinRating;
        $[39] = setSearchQuery;
        $[40] = setSelectedGenre;
        $[41] = setSelectedLang;
        $[42] = setSelectedYear;
        $[43] = setSortBy;
        $[44] = sortBy;
        $[45] = t20;
    } else {
        t20 = $[45];
    }
    let t21;
    if ($[46] !== favorites || $[47] !== isDark || $[48] !== paginatedMovies) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MovieGrid, {
            movies: paginatedMovies,
            favorites: favorites,
            onToggleFavorite: toggleFavorite,
            onSelectMovie: setSelectedMovie,
            isDark: isDark
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 211,
            columnNumber: 11
        }, this);
        $[46] = favorites;
        $[47] = isDark;
        $[48] = paginatedMovies;
        $[49] = t21;
    } else {
        t21 = $[49];
    }
    let t22;
    if ($[50] !== currentPage || $[51] !== isDark || $[52] !== setCurrentPage || $[53] !== totalPages) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MoviePagination, {
            currentPage: currentPage,
            totalPages: totalPages,
            onPageChange: setCurrentPage,
            isDark: isDark
        }, void 0, false, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[50] = currentPage;
        $[51] = isDark;
        $[52] = setCurrentPage;
        $[53] = totalPages;
        $[54] = t22;
    } else {
        t22 = $[54];
    }
    let t23;
    if ($[55] !== t19 || $[56] !== t20 || $[57] !== t21 || $[58] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
            children: [
                t19,
                t20,
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 232,
            columnNumber: 11
        }, this);
        $[55] = t19;
        $[56] = t20;
        $[57] = t21;
        $[58] = t22;
        $[59] = t23;
    } else {
        t23 = $[59];
    }
    let t24;
    if ($[60] !== t23 || $[61] !== t3 || $[62] !== t4) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/movies/page.tsx",
            lineNumber: 243,
            columnNumber: 11
        }, this);
        $[60] = t23;
        $[61] = t3;
        $[62] = t4;
        $[63] = t24;
    } else {
        t24 = $[63];
    }
    return t24;
}
_s(CineVerseApp, "P9poDUEGTIjDmOkr5UQ2iqD6+MQ=", false, function() {
    return [
        useMoviesFilter
    ];
});
_c = CineVerseApp;
function _CineVerseAppHeaderOnOpenArchInspector() {}
function _CineVerseAppHeaderOnOpenAddModal() {}
function _CineVerseAppToggleThemeSetTheme(prev) {
    return prev === "dark" ? "light" : "dark";
}
var _c;
__turbopack_context__.k.register(_c, "CineVerseApp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_movies_page_tsx_1l2gv76._.js.map