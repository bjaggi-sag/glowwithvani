import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "./work.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap"
});

const serif = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://glowwithvani.com"),
  title: {
    default: "GlowWithVani | Toronto Makeup Artist | Editorial, Film & Bridal",
    template: "%s | GlowWithVani"
  },
  description:
    "Makeup artistry by Gurvani Kaur in Toronto and the GTA. Editorial and fashion, film and music videos, theatre, SFX, refined bridal beauty, and events.",
  keywords: [
    "Toronto makeup artist",
    "makeup artist Toronto",
    "bridal makeup artist Toronto",
    "luxury makeup artist Toronto",
    "editorial makeup Toronto",
    "event makeup artist Toronto",
    "theatre makeup artist Toronto",
    "SFX makeup artist Toronto",
    "destination wedding makeup artist",
    "GlowWithVani"
  ],
  applicationName: "GlowWithVani",
  category: "beauty",
  creator: "GlowWithVani",
  publisher: "GlowWithVani",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }]
  },
  formatDetection: {
    email: true,
    address: true,
    telephone: false
  },
  openGraph: {
    title: "GlowWithVani | Toronto Makeup Artist | Editorial, Film & Bridal",
    description:
      "Toronto makeup artistry for editorial, film, music videos, theatre, SFX, bridal, and events.",
    type: "website",
    url: "https://glowwithvani.com",
    siteName: "GlowWithVani",
    locale: "en_CA",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "GlowWithVani logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowWithVani | Toronto Makeup Artist | Editorial, Film & Bridal",
    description:
      "Toronto makeup artistry for editorial, film, music videos, theatre, SFX, bridal, and events.",
    images: ["/icon.png"]
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var stored=localStorage.getItem('glowwithvani-theme');document.documentElement.dataset.theme=stored==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`
          }}
        />
      </head>
      <body className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
