import type { MetadataRoute } from "next";
import { alternatesFor, langs, pageUrl, routes, type Page } from "@/lang";

export const dynamic = "force-static";

// Every page in every language, each listing its translations, so Google shows each searcher the right one
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes) as Page[]).flatMap((page) =>
    langs.map((lang) => {
      const { en, nb, ar } = alternatesFor(page);
      return {
        url: pageUrl(page, lang),
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: page === "home" ? 1 : 0.8,
        alternates: { languages: { en, nb, ar } },
      };
    }),
  );
}
