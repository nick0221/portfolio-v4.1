"use client";

import { createContext, useContext, type ReactNode } from "react";

// The inline script in layout.tsx applies the theme class before paint.
// Icons in Nav switch with CSS (`dark:` variants), so no React state is needed.
const ThemeContext = createContext<{ toggleTheme: () => void }>({
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return <ThemeContext.Provider value={{ toggleTheme }}>{children}</ThemeContext.Provider>;
}
