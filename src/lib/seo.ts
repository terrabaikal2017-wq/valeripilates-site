import type { Metadata } from "next";
import { canonicalUrl } from "./site-url";

const pages = {
  "/": {
    title: "Reformer Pilates Studio in Arjan, Dubai | VALERI",
    description: "Discover VALERI Reformer Pilates in Oxford Gardens, Arjan, Dubai. Small group classes for all levels and private sessions. Book your first class online.",
    image: "/images/home-hero.jpg",
    alt: "VALERI Reformer Pilates studio in Arjan, Dubai",
  },
  "/classes": {
    title: "Reformer Pilates Classes in Arjan, Dubai | VALERI",
    description: "Explore beginner, all-level, intermediate and advanced Reformer Pilates classes at VALERI in Arjan, Dubai. Small group training and private 1:1 sessions.",
    image: "/images/classes-hero.jpg",
    alt: "Reformer Pilates classes at VALERI",
  },
  "/first-visit": {
    title: "First Reformer Pilates Class in Arjan, Dubai | VALERI",
    description: "New to Reformer Pilates? Prepare for your first class at VALERI in Arjan, Dubai. Learn what to bring, what to expect and how to book your first session.",
    image: "/images/fv-hero.jpg",
    alt: "A first visit to VALERI Pilates studio",
  },
  "/pricing": {
    title: "Pilates Prices & Memberships in Arjan, Dubai | VALERI",
    description: "Explore VALERI Reformer Pilates prices in Arjan, Dubai, including introductory offers, class packs, monthly memberships and private sessions.",
    image: "/images/studio.jpg",
    alt: "The VALERI Pilates studio",
  },
  "/schedule": {
    title: "Reformer Pilates Schedule in Arjan, Dubai | VALERI",
    description: "View the live VALERI Reformer Pilates class schedule in Arjan, Dubai. Choose your class, check available spots and book online at our Oxford Gardens studio.",
    image: "/images/studio.jpg",
    alt: "Reformer Pilates equipment at VALERI",
  },
  "/team": {
    title: "Pilates Instructors in Arjan, Dubai | VALERI",
    description: "Meet the qualified Reformer Pilates instructors at VALERI in Oxford Gardens, Arjan, Dubai. Get to know your coaches and find a class that suits your level.",
    image: "/images/life-hero.jpg",
    alt: "VALERI Pilates studio and team",
  },
  "/terms": {
    title: "Terms & Conditions | VALERI Pilates, Dubai",
    description: "VALERI Pilates studio terms and conditions for class bookings, cancellations, memberships, class packs and studio policies in Dubai.",
    image: "/images/studio.jpg",
    alt: "VALERI Pilates studio",
    noindex: true,
  },
  "/privacy": {
    title: "Privacy Policy | VALERI Pilates, Dubai",
    description: "Read how Valeri Pilates Fitness Club LLC in Dubai handles personal data and privacy.",
    image: "/images/studio.jpg",
    alt: "VALERI Pilates studio",
    noindex: true,
  },
} as const;

export type SeoPath = keyof typeof pages;

/** Keep location and the service in CMS overrides for the public marketing pages. */
export function hasLocalPilates(value: string): boolean {
  return /\bpilates\b/i.test(value) && /\barjan\b/i.test(value) && /\bdubai\b/i.test(value);
}

export function pageMetadata(
  path: SeoPath,
  options: { image?: { src: string; alt: string }; title?: string; description?: string } = {},
): Metadata {
  const page = pages[path];
  const title = options.title && hasLocalPilates(options.title) ? options.title.trim() : page.title;
  const description = options.description && hasLocalPilates(options.description)
    ? options.description.trim()
    : page.description;
  const url = canonicalUrl(path);
  const image = {
    url: canonicalUrl(options.image?.src || page.image),
    alt: options.image?.alt || page.alt,
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_AE",
      siteName: "VALERI Pilates",
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...("noindex" in page ? { robots: { index: false, follow: true } } : {}),
  };
}
