import { ArrowIcon } from "@/components/ArrowIcon";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { WorkExplorer } from "@/components/WorkExplorer";
import { getPortfolioItems } from "@/data/portfolio";
import { getWorkProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "The Work | Editorial, Film, SFX & Bridal Portfolio",
  description:
    "Explore Gurvani Kaur's makeup portfolio by discipline: editorial and fashion, film and video, theatre and SFX, bridal and beauty. Watch videos and discover published editorials.",
  alternates: { canonical: "/portfolio/" },
};

export default function PortfolioPage() {
  const photos = getPortfolioItems();
  return (
    <main id="main-content" className="section work-page">
      <div className="container">
        <header className="work-page-heading">
          <div>
            <p className="section-kicker">Gurvani Kaur</p>
            <h1>
              Makeup <em>portfolio</em>
            </h1>
          </div>
          <div>
            <p className="section-copy">
              Choose a category or search by look, artist or magazine.
            </p>
            <Link href="/contact" className="text-link">
              Check availability <ArrowIcon />
            </Link>
          </div>
        </header>
        <Suspense
          fallback={
            <PortfolioGrid items={photos} categories={[]} hideFilters />
          }
        >
          <WorkExplorer photos={photos} projects={getWorkProjects()} />
        </Suspense>
      </div>
    </main>
  );
}
