import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Indian Bridal Makeup Toronto",
  description:
    "GlowWithVani offers Indian bridal makeup in Toronto with polished glam, skin-focused artistry, and bridal looks designed for weddings, ceremonies, and destination events.",
  keywords: [
    "Indian bridal makeup Toronto",
    "South Asian bridal makeup Toronto",
    "Indian makeup artist Toronto",
    "Indian wedding makeup Toronto",
    "bridal makeup Toronto Indian",
    "South Asian wedding makeup GTA",
  ],
  alternates: {
    canonical: "/indian-bridal-makeup-toronto/",
  },
};

export default function IndianBridalMakeupTorontoPage() {
  return (
    <>
      <ServiceLandingPage indian />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Indian Bridal Makeup Toronto",
            serviceType: "Indian Bridal Makeup",
            provider: {
              "@type": "BeautySalon",
              name: "GlowWithVani",
              url: "https://glowwithvani.com",
            },
            areaServed: ["Toronto", "GTA", "Worldwide"],
            url: "https://glowwithvani.com/indian-bridal-makeup-toronto/",
          }),
        }}
      />
    </>
  );
}
