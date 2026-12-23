"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem("trueminutes-theme", next);
    } catch {
      // The theme still works for this visit if storage is blocked.
    }
  }

  return (
    <button type="button" onClick={toggle} className="theme-toggle">
      <span className="switch-light" title="Switch to light mode">
        <Sun size={18} /><span className="sr-only">Switch to light mode</span>
      </span>
      <span className="switch-dark" title="Switch to dark mode">
        <Moon size={18} /><span className="sr-only">Switch to dark mode</span>
      </span>
    </button>
  );
}
