"use client";

import { createContext, useContext, type ReactNode } from "react";

// The inline script in layout.tsx applies the theme class before paint.
// Icons in Nav switch with CSS (`dark:` variants), so no React state is needed.
const ThemeContext = createContext<{
  toggleTheme: (origin?: { x: number; y: number }) => void;
}>({
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const toggleTheme = (origin?: { x: number; y: number }) => {
    const next = !document.documentElement.classList.contains("dark");
    const apply = () => {
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
    };

    // Circular wipe from the toggle button via the View Transitions API.
    // Unsupported browsers (and reduced motion) just swap instantly.
    const doc = document as ViewTransitionDocument;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !doc.startViewTransition) {
      apply();
      return;
    }
    if (origin) {
      document.documentElement.style.setProperty("--wipe-x", `${origin.x}px`);
      document.documentElement.style.setProperty("--wipe-y", `${origin.y}px`);
    }
    doc.startViewTransition(apply);
  };

  return <ThemeContext.Provider value={{ toggleTheme }}>{children}</ThemeContext.Provider>;
}
