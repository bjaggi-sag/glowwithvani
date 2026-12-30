import { ArrowIcon } from "@/components/ArrowIcon";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PortraitHero } from "@/components/PortraitHero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ServicesPricingSection } from "@/components/ServicesPricingSection";
import { InstagramIcon } from "@/components/InstagramIcon";
import {
  getHomepagePortfolioItems,
  getPortfolioCategoriesForItems,
  getPortfolioItems,
} from "@/data/portfolio";
import { services } from "@/data/services";
import { Reveal } from "@/components/Reveal";
import { getWorkProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Toronto Makeup Artist | Editorial, Film & Bridal",
  description:
    "Makeup artistry by Gurvani Kaur in Toronto and the GTA. Explore editorial beauty, film and music video work, theatre, SFX, and refined bridal makeup.",
  keywords: [
    "Toronto makeup artist",
    "bridal makeup artist Toronto",
    "Toronto bridal makeup",
    "luxury makeup artist Toronto",
    "Toronto editorial makeup artist",
    "Toronto event makeup artist",
    "Toronto theatre makeup artist",
    "Toronto creative makeup artist",
    "GTA makeup artist",
    "destination wedding makeup artist",
    "GlowWithVani",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const featuredPortfolioItems = getHomepagePortfolioItems();
  const portfolioItems = getPortfolioItems();
  const portfolioCategories = getPortfolioCategoriesForItems(portfolioItems);

  const projects = getWorkProjects().filter((project) => project.featured);
  return (
    <main id="main-content">
      <PortraitHero />
      <div className="press">
        <div className="container press-inner">
          <p className="section-kicker">As seen in</p>
          <Link href="/portfolio?project=goji-beauty-editorial">GOJI</Link>
          <Link href="/portfolio?project=gezno-coffee-and-contracts">
            GEZNO
          </Link>
          <Link href="/portfolio?project=out-and-out-the-new-era">
            OUT-AND-OUT
          </Link>
        </div>
      </div>

      <ServicesPricingSection />

      <section id="portfolio-preview" className="container section">
        <div className="section-header">
          <h2>
            Selected <em>work</em>
          </h2>
          <Link href="/portfolio" className="text-link">
            Full portfolio <ArrowIcon />
          </Link>
        </div>
        <PortfolioGrid
          items={portfolioItems}
          categories={portfolioCategories}
          preview
          featuredItems={featuredPortfolioItems}
        />
      </section>

      <section id="screen-print" className="section screen-print-section">
        <div className="container">
          <div className="section-header" id="productions">
            <h2>
              Screen <em>&amp; print</em>
            </h2>
            <Link href="/contact?type=production" className="text-link">
              Production inquiries <ArrowIcon />
            </Link>
          </div>
          <div className="homepage-video-grid">
            {projects
              .filter((p) => p.format === "video")
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>
          <div className="publication-feature-grid">
            {projects
              .filter((p) => p.format === "publication")
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>
        </div>
      </section>

      <section id="about" className="container section split artist">
        <Image
          src="/brand/gurvani.png"
          alt="Gurvani Kaur, makeup artist behind GlowWithVani"
          width={660}
          height={660}
        />
        <Reveal>
          <p className="section-kicker">Behind GlowWithVani</p>
          <h2>
            Hi, I’m <em>Gurvani.</em>
          </h2>
          <p className="section-copy">
            I’m a makeup artist based in Toronto. My work takes me from wedding
            mornings to magazine shoots, music videos and theatre.
          </p>
          <p className="section-copy">
            For a wedding, I like to start with what you wear every day. Tell me
            what you love, what you usually skip and what you’re excited to try.
          </p>
          <div className="actions">
            <Link href="/contact" className="button button-solid">
              Get in touch <ArrowIcon />
            </Link>
            <a
              href="https://instagram.com/GlowWithVanii"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <InstagramIcon className="instagram-icon" /> Instagram
            </a>
          </div>
        </Reveal>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BeautySalon",
                "@id": "https://glowwithvani.com/#business",
                name: "GlowWithVani",
                url: "https://glowwithvani.com",
                image: "https://glowwithvani.com/icon.png",
                description:
                  "Toronto makeup artist for editorial, film, music videos, theatre, SFX, bridal beauty, and events.",
                areaServed: ["Toronto", "GTA", "Worldwide"],
                sameAs: ["https://instagram.com/GlowWithVanii"],
                brand: {
                  "@type": "Brand",
                  name: "GlowWithVani",
                },
              },
              {
                "@type": "Person",
                "@id": "https://glowwithvani.com/#gurvani-kaur",
                name: "Gurvani Kaur",
                jobTitle: "Makeup Artist",
                worksFor: {
                  "@id": "https://glowwithvani.com/#business",
                },
                sameAs: ["https://instagram.com/GlowWithVanii"],
              },
              {
                "@type": "OfferCatalog",
                "@id": "https://glowwithvani.com/#services",
                name: "GlowWithVani Makeup Services",
                itemListElement: services.map((service) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: service.title,
                    description: service.description,
                    provider: {
                      "@id": "https://glowwithvani.com/#business",
                    },
                  },
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    priceCurrency: "CAD",
                    price: service.startingPrice.replace(/[^0-9]/g, ""),
                  },
                })),
              },
            ],
          }),
        }}
      />
    </main>
  );
}
