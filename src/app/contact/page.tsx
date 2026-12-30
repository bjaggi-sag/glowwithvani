import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export const metadata: Metadata = {
  title: "Check availability",
  description:
    "Contact Toronto makeup artist Gurvani Kaur for film, music video, editorial, theatre, SFX, bridal, and event makeup. Share your production brief or booking details.",
  keywords: [
    "book makeup artist Toronto",
    "contact bridal makeup artist Toronto",
    "destination wedding makeup booking",
    "GTA makeup artist inquiry",
    "GlowWithVani contact",
  ],
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="section">
      <div className="container contact-layout">
        <div className="contact-heading">
          <p className="section-kicker">Booking inquiries</p>
          <h1>
            Check <em>availability</em>
          </h1>
          <p className="section-copy">
            Share your plans with Gurvani. She’ll email you about availability,
            pricing and next steps, usually within 24 to 48 hours.
          </p>
          <p className="section-copy">
            Sending an inquiry doesn’t reserve your date.
          </p>
          <div className="contact-links">
            <WhatsAppLink />
            <a href="mailto:glowwithvani@gmail.com" className="text-link">
              glowwithvani@gmail.com
            </a>
          </div>
        </div>
        <Suspense fallback={<p role="status">Loading inquiry form…</p>}>
          <ContactForm />
        </Suspense>
      </div>
    </main>
  );
}
