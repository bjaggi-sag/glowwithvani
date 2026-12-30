"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowIcon } from "./ArrowIcon";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const nextTheme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(nextTheme);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("glowwithvani-theme", nextTheme);
    } catch {
      /* Theme still works when storage is unavailable. */
    }
    setTheme(nextTheme);
  }

  return (
    <header className="site-header">
      <div className="container inner">
        <Link
          href="/"
          onClick={closeMenu}
          className="brand"
          aria-label="GlowWithVani home"
        >
          <Image
            src="/portfolio/optimized/logo.webp"
            alt=""
            width={60}
            height={60}
            className="brand-logo brand-logo-light"
          />
          <Image
            src="/portfolio/optimized/logo-dark-transparent.webp"
            alt=""
            width={60}
            height={60}
            className="brand-logo brand-logo-dark"
          />
          <span className="brand-wordmark">GlowWithVani</span>
        </Link>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle color theme"
            aria-pressed={theme === "dark"}
            onClick={toggleTheme}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {theme === "dark" ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              ) : (
                <path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z" />
              )}
            </svg>
          </button>
          <Link
            href="/contact"
            className="button book-link"
            onClick={closeMenu}
          >
            Book now <ArrowIcon />
          </Link>

          <button
            type="button"
            className={`nav-toggle${isOpen ? " open" : ""}`}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`nav${isOpen ? " open" : ""}`}
          aria-label="Primary"
        >
          <Link href="/toronto-bridal-makeup-artist" onClick={closeMenu}>
            Bridal
          </Link>
          <Link href="/portfolio" onClick={closeMenu}>
            Portfolio
          </Link>
          <Link href="/#services" onClick={closeMenu}>
            Services
          </Link>
          <Link href="/#screen-print" onClick={closeMenu}>
            Screen &amp; print
          </Link>
          <Link href="/#about" onClick={closeMenu}>
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
