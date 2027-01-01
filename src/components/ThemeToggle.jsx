import { Moon, Sun } from "@phosphor-icons/react";

export function ThemeToggle({ theme, onToggle }) {
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <button
      type="button"
      className="pf-theme"
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      <Icon aria-hidden="true" />
      <span>{theme === "dark" ? "Day" : "Night"}</span>
    </button>
  );
}
