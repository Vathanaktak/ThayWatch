"use client";

import { flushSync } from "react-dom";

/**
 * Executes a circular reveal view transition originating from the button's position.
 * Expands smoothly across the entire screen when toggling between dark and light themes.
 */
export function executeThemeTransition(
  event: React.MouseEvent<HTMLElement> | { currentTarget: HTMLElement },
  updateTheme: () => void,
) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    updateTheme();
    return;
  }

  // Prevent multiple overlapping transitions
  if (document.documentElement.classList.contains("theme-transitioning")) {
    return;
  }

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready: Promise<void>;
      finished: Promise<void>;
    };
  };

  const isAppearanceTransition =
    typeof doc.startViewTransition === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!isAppearanceTransition) {
    updateTheme();
    return;
  }

  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  // Calculate distance to the furthest corner of the viewport
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  document.documentElement.classList.add("theme-transitioning");

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        updateTheme();
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Fallback silently if animate fails
      });

    transition.finished.finally(() => {
      document.documentElement.classList.remove("theme-transitioning");
    });
  } catch {
    document.documentElement.classList.remove("theme-transitioning");
    updateTheme();
  }
}
