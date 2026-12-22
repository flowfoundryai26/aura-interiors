import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/playfair-display/wght.css";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "swiper/css";
import "./globals.css";
import { studio, siteUrl } from "@/config/studio";
const title = studio.name + " | Interior Designers in " + studio.city;
const description =
  "Explore living rooms, bedrooms, modular kitchens and full-home interiors in Vijayawada, Andhra Pradesh. Discuss a design and your budget with Aura Interiors.";
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#F8F5F0",
};
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: studio.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/photos/share.jpg",
        width: 1200,
        height: 630,
        alt: "Living room design concept",
      },
    ],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: studio.name,
    slogan: studio.tagline,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: studio.city,
      addressRegion: studio.state,
      addressCountry: "IN",
      streetAddress: studio.address || undefined,
    },
    telephone: studio.phone || undefined,
    email: studio.email || undefined,
    sameAs: [studio.instagram, studio.facebook].filter(Boolean),
  };
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
