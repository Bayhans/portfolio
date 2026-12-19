import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { no } from "@/data/content.no";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const pageTitle = `${no.site.name} · ${no.site.title}`;

export const metadata: Metadata = {
  title: pageTitle,
  description: no.site.description,
  alternates: {
    canonical: no.site.url,
    languages: { en: "https://bayhans.github.io/portfolio/", nb: no.site.url, "x-default": "https://bayhans.github.io/portfolio/" },
  },
  openGraph: {
    type: "website",
    locale: "nb_NO",
    alternateLocale: "en_US",
    url: no.site.url,
    title: pageTitle,
    description: no.site.shareDescription,
    images: [{ url: `${basePath}/og-image.png`, width: 1200, height: 630, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: no.site.shareDescription,
    images: [`${basePath}/og-image.png`],
  },
};

export default function NorwegianHome() {
  return <HomePage lang="no" />;
}
