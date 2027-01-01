import { useEffect, useState } from "react";

const storageKey = "lester-theme";
function readPreference() {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  const [preference, setPreference] = useState(readPreference);
  const theme = preference || "light";
  useEffect(() => {
    const sync = (event) => {
      if (event.key === storageKey) setPreference(readPreference());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#1b2420" : "#f8f7f2");
  }, [theme]);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setPreference(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      /* Theme still works without storage. */
    }
  };
  return { theme, toggleTheme };
}
