import type { MetadataRoute } from "next";
import { ARCANOS_ANUAIS } from "@/data/arcanos";
import { absoluteUrl, getArcanoPath } from "@/lib/seo";

const STATIC_LAST_MODIFIED = new Date("2026-12-24T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/arcanos"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/carta-diaria"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/leituras"),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const arcanoRoutes: MetadataRoute.Sitemap = ARCANOS_ANUAIS.map((arcano) => ({
    url: absoluteUrl(getArcanoPath(arcano)),
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...arcanoRoutes];
}
