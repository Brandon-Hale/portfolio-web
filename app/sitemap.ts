import type { MetadataRoute } from "next";
import { seo } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      // Trailing slash to match `trailingSlash: true`, so the sitemap and the
      // canonical link point at the same URL.
      url: `${seo.url}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
