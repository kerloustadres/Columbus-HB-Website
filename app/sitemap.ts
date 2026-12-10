import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { HOME_UPDATED_ISO, LEGAL_UPDATED_ISO, SITE_URL } from "@/lib/site";

/** Every indexable page. Add new pages here so Google can find them. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(HOME_UPDATED_ISO), changeFrequency: "weekly", priority: 1 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: g.kind === "guide" ? 0.8 : 0.7,
    })),
    { url: `${SITE_URL}/privacy-policy`, lastModified: new Date(LEGAL_UPDATED_ISO), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-and-conditions`, lastModified: new Date(LEGAL_UPDATED_ISO), changeFrequency: "yearly", priority: 0.3 },
  ];
}
