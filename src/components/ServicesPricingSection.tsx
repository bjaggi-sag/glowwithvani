import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { ArrowIcon } from "./ArrowIcon";
import { Reveal } from "./Reveal";

const menu = [
  ["bridal-makeup", "Bridal makeup"],
  ["bridal-trial", "Bridal trial"],
  ["soft-glam-event", "Soft glam & events"],
  ["photoshoot-content", "Photoshoots"],
];

export function ServicesPricingSection() {
  return (
    <section id="services" className="container section split">
      <Image
        className="service-photo"
        src="/portfolio/optimized/bridal-raw-464.webp"
        alt="Wedding makeup with a peach bridal look"
        width={600}
        height={750}
      />
      <Reveal>
        <p className="section-kicker">Services &amp; pricing</p>
        <h2>
          For your <em>wedding</em>
          <br />
          and beyond
        </h2>
        <p className="section-copy">
          Choose a service to ask about your date. For a wedding party or
          multiple events, request a group quote.
        </p>
        <div className="rate-list">
          {menu.map(([id, title]) => {
            const service = services.find((item) => item.id === id)!;
            return (
              <Link key={id} href={`/contact?type=${id}`}>
                <span>{title}</span>
                <small>
                  {service.startingPrice.replace("Starting at CAD ", "From $")}
                </small>
                <ArrowIcon />
              </Link>
            );
          })}
        </div>
        <p className="fine">Prices in CAD. Travel fees may apply.</p>
        <div className="actions">
          <Link href="/toronto-bridal-makeup-artist" className="text-link">
            Explore bridal <ArrowIcon />
          </Link>
          <a
            className="text-link"
            href="/downloads/glowwithvani-pricing.png"
            download
          >
            Download rates <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
