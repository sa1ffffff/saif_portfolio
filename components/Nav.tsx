"use client";

import { useEffect, useState } from "react";
import { links } from "@/lib/site";

const sections = [
  ["Work", "/#work"],
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Certifications", "/#certifications"],
  ["Contact", "/#contact"]
];

/** [fixed] pages (Safar) have their own palette, so they carry no theme toggle. */
export default function Nav({ fixed = false }: { fixed?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <header className="header">
      <div className="wrap header-row">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full navigation, so the view transition runs */}
        <a href="/" className="header-name">Saifullah Waseem</a>
        <nav aria-label="Main" className="header-nav" data-open={open} id="menu">
          {sections.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={links.resume} onClick={() => setOpen(false)}>Résumé</a>
        </nav>
        <div className="header-tools">
          {!fixed && (
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Switch between light and dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="8.2" />
                <path d="M12 3.8a8.2 8.2 0 0 1 0 16.4Z" fill="currentColor" stroke="none" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 9h16M4 15h16"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
