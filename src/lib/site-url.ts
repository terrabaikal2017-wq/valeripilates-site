/** Canonical production origin. The .ae domain serves the same website. */
export const SITE_URL = "https://valeripilates.com";

export function canonicalUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}
