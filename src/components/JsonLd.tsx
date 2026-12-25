import type { SiteSettings } from "@/data";

import { canonicalUrl } from "@/lib/site-url";

const siteUrl = canonicalUrl("/");

function schemaScript(data: object) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function WebsiteJsonLd() {
  return schemaScript({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    name: "VALERI Pilates",
    alternateName: "VALERI",
    url: siteUrl,
    inLanguage: "en-AE",
    publisher: { "@id": `${siteUrl}#studio` },
  });
}

export default function JsonLd({ settings }: { settings: SiteSettings }) {
  const sameAs = [settings.instagramUrl].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "@id": `${siteUrl}#studio`,
    name: settings.name,
    alternateName: "VALERI Pilates",
    legalName: settings.legalName,
    description: settings.seoDescription,
    url: siteUrl,
    image: canonicalUrl(settings.images.homeHero.src),
    ...(settings.logoUrl ? { logo: canonicalUrl(settings.logoUrl) } : {}),
    ...(settings.phone ? { telephone: settings.phone } : {}),
    hasMap: settings.mapUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.addressLine1,
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.065706,
      longitude: 55.247516,
    },
    areaServed: {
      "@type": "Place",
      name: "Arjan, Dubai",
    },
    ...(settings.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email) ? { email: settings.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    priceRange: "$$",
  };

  return schemaScript(data);
}
