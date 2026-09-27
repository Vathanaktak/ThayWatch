"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { executeThemeTransition } from "@/features/shared/utils/themeTransition";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    setMounted(true);
    const savedTheme =
      (localStorage.getItem("theme") as "dark" | "light") || null;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const nextTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : prefersDark
          ? "dark"
          : "light";

    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  }, []);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    executeThemeTransition(e, () => {
      const nextTheme = theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      localStorage.setItem("theme", nextTheme);
    });
  };

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle visual theme"
      className="p-2.5 rounded-full bg-slate-200 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 hover:text-amber-400 transition-colors"
    >
      {mounted && theme === "dark" ? (
        <Sun className="w-4 h-4" />
      ) : (
        <Moon className="w-4 h-4" />
      )}
    </button>
  );
}
