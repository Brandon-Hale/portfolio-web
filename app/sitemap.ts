import type { MetadataRoute } from "next";
import { seo } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: seo.url,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
