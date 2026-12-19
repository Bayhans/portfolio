import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/data/content";
import { langScript } from "@/lang";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const pageTitle = `${site.name} · ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://bayhans.github.io"),
  title: pageTitle,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: {
    canonical: site.url,
    languages: { en: site.url, nb: `${site.url}no/`, "x-default": site.url },
  },
  icons: { icon: `${basePath}/favicon.png` },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "nb_NO",
    url: site.url,
    title: pageTitle,
    description: site.shareDescription,
    images: [{ url: `${basePath}/og-image.png`, width: 1200, height: 630, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: site.shareDescription,
    images: [`${basePath}/og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#080b12" },
  ],
};

// Runs before paint so the page never flashes the wrong theme.
// Dark is the default; a saved choice wins.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'){document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body className="min-h-screen">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
