import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/site-url";

/** Indexable marketing pages. Legal drafts and Sanity Studio are excluded. */
const routes = ["/", "/classes", "/pricing", "/schedule", "/first-visit", "/team"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: canonicalUrl(path) }));
}
