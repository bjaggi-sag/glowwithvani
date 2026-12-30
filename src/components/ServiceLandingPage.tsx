import Link from "next/link";
import Image from "next/image";
import { getPortfolioItems } from "@/data/portfolio";
import { services } from "@/data/services";
import { PortfolioGrid } from "./PortfolioGrid";
import { ArrowIcon } from "./ArrowIcon";

export function ServiceLandingPage({ indian = false }: { indian?: boolean }) {
  const gallery = getPortfolioItems().filter(
    (item) =>
      item.displayTags.includes("Bridal") ||
      item.displayTags.includes("Reception"),
  );
  const rate = (id: string) =>
    services
      .find((service) => service.id === id)
      ?.startingPrice.replace("Starting at CAD ", "$");
  return (
    <main id="main-content" className="container">
      <section className="section split bridal">
        <Image
          className="service-photo"
          src={
            indian
              ? "/portfolio/optimized/bridal-raw-464.webp"
              : "/portfolio/optimized/bridal-2.webp"
          }
          alt="Bridal makeup by Gurvani Kaur"
          width={600}
          height={750}
          priority
        />
        <div>
          <p className="section-kicker">
            Toronto, GTA &amp; destination weddings
          </p>
          <h1>
            {indian ? "Indian bridal" : "Bridal"} <em>makeup</em>
          </h1>
          <p className="section-copy">
            {indian
              ? "Planning a mehndi, sangeet, ceremony or reception? Share your outfits and jewellery with Gurvani to plan a different look for each event."
              : "Start with your wedding date, where you’ll be getting ready and what time you need to leave. If your bridesmaids or family need makeup too, include them in your count."}
          </p>
          <p className="section-copy">
            Bridal makeup starts at {rate("bridal-makeup")} CAD. A separate
            trial starts at {rate("bridal-trial")} CAD. Group quotes are
            available and travel fees may apply.
          </p>
          <div className="actions">
            <Link
              className="button button-solid"
              href="/contact?type=bridal-makeup"
            >
              Check availability <ArrowIcon />
            </Link>
            <Link className="text-link" href="/contact?type=bridal-trial">
              Ask about a trial <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <h2>
            Bridal <em>looks</em>
          </h2>
          <Link
            className="text-link"
            href={
              indian
                ? "/toronto-bridal-makeup-artist"
                : "/indian-bridal-makeup-toronto"
            }
          >
            {indian ? "Toronto weddings" : "Indian weddings"} <ArrowIcon />
          </Link>
        </div>
        <PortfolioGrid items={gallery} categories={[]} hideFilters />
      </section>
    </main>
  );
}
