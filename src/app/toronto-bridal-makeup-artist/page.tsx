import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Toronto Bridal Makeup Artist",
  description:
    "GlowWithVani is a Toronto bridal makeup artist offering polished, long-wear bridal glam across Toronto, the GTA, and destination weddings worldwide.",
  keywords: [
    "Toronto bridal makeup artist",
    "bridal makeup artist Toronto",
    "luxury bridal makeup Toronto",
    "wedding makeup artist Toronto",
    "bridal glam GTA",
    "destination wedding makeup artist Toronto",
  ],
  alternates: {
    canonical: "/toronto-bridal-makeup-artist/",
  },
};

export default function TorontoBridalMakeupArtistPage() {
  return (
    <>
      <ServiceLandingPage />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Toronto Bridal Makeup Artist",
            serviceType: "Bridal Makeup",
            provider: {
              "@type": "BeautySalon",
              name: "GlowWithVani",
              url: "https://glowwithvani.com",
            },
            areaServed: ["Toronto", "GTA", "Worldwide"],
            url: "https://glowwithvani.com/toronto-bridal-makeup-artist/",
          }),
        }}
      />
    </>
  );
}
