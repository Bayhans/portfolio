import type { Metadata } from "next";
import { alternatesFor, contentFor, ogLocale, pageUrl, type Lang, type Page } from "@/lang";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Title, description, language links and link previews for one page in one language */
export function pageMetadata(page: Page, lang: Lang): Metadata {
  const c = contentFor[lang];
  const title = page === "home" ? `${c.site.name} · ${c.site.title}` : c.landing[page].metaTitle;
  const description = page === "home" ? c.site.description : c.landing[page].metaDescription;
  const share = page === "home" ? c.site.shareDescription : c.landing[page].metaDescription;
  const url = pageUrl(page, lang);
  const image = { url: `${basePath}/og-image.png`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternatesFor(page) },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: (Object.keys(ogLocale) as Lang[]).filter((l) => l !== lang).map((l) => ogLocale[l]),
      url,
      siteName: c.site.name,
      title,
      description: share,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: share, images: [image.url] },
  };
}
