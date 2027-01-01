import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { resumeUrl } from "../content/links";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  ["Work", "projects"],
  ["About", "about-story"],
  ["Journey", "experience"],
  ["Contact", "contact"],
];

export function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const headerRef = useRef(null);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 761px)");
    const update = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);
  return (
    <header className="pf-header" ref={headerRef}>
      <a className="pf-name" href="#about" aria-label="John Lester home">
        Lester<span>.</span>
      </a>
      <nav className="pf-desktop-nav" aria-label="Primary navigation">
        {navigation.map(([label, id]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <a
        className="pf-header-resume"
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Resume <ArrowUpRight aria-hidden="true" />
      </a>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      <button
        type="button"
        ref={menuButton}
        className="pf-menu-button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
      </button>
      <nav
        id="mobile-navigation"
        className="pf-mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {navigation.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Resume (PDF)
        </a>
      </nav>
    </header>
  );
}
