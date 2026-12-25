import type { MetadataRoute } from "next";

import { SITE_URL, canonicalUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio", "/studio/"],
    },
    sitemap: canonicalUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
