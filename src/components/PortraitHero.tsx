"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "./ArrowIcon";

const portraits = [
  {
    file: "bridal-2",
    category: "Bridal",
    alt: "Bridal makeup under a peach veil with gold embroidery",
  },
  {
    file: "before-the-red-carpet-1",
    category: "Beauty",
    alt: "Vintage beauty portrait with winged liner and red lips",
  },
  {
    file: "chris-studio-editorial-4",
    category: "Editorial",
    alt: "Black and white studio portrait with windswept hair",
  },
];

export function PortraitHero() {
  const [slide, setSlide] = useState(0);
  const move = (step: number) =>
    setSlide((i) => (i + step + portraits.length) % portraits.length);

  return (
    <section className="hero" aria-label="Makeup by Gurvani Kaur">
      <div className="hero-photography">
        {portraits.map(({ file, alt }, i) => (
          <Image
            key={file}
            src={`/portfolio/optimized/${file}.webp`}
            alt={alt}
            fill
            priority={i === 0}
            aria-hidden={i !== slide}
            className={i === slide ? "current" : ""}
          />
        ))}
      </div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="section-kicker">
            Toronto &amp; GTA <span>·</span> Makeup Artist
          </p>
          <h1>
            Makeup by
            <br />
            <em>Gurvani Kaur</em>
          </h1>
          <p className="hero-intro">
            Makeup for weddings, editorial shoots and film. Available for travel
            and destination weddings.
          </p>
          <div className="actions">
            <Link href="/contact" className="button button-solid">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M7 3v4M17 3v4m-8 8 2 2 4-4" />
              </svg>
              Check availability
            </Link>
            <Link href="/portfolio" className="text-link">
              View portfolio <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="slide-controls">
          <span aria-live="polite" aria-atomic="true">
            {portraits[slide].category}{" "}
            <span className="slide-number">
              0{slide + 1} / 0{portraits.length}
            </span>
          </span>
          <button
            type="button"
            aria-label="Previous portrait"
            onClick={() => move(-1)}
          >
            <ArrowIcon direction="right" />
          </button>
          <button
            type="button"
            aria-label="Next portrait"
            onClick={() => move(1)}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
