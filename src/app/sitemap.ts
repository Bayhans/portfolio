import type { MetadataRoute } from "next";
import { site } from "@/data/content";
import { no } from "@/data/content.no";

export const dynamic = "force-static";

// Both language versions, each pointing to the other, so Google shows the right one to each searcher
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: site.url, nb: no.site.url };
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: no.site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1, alternates: { languages } },
  ];
}
