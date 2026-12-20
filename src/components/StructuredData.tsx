import type { Content } from "@/data/content";

/**
 * Describes me and the page to search engines (schema.org JSON-LD):
 * who I am, what I do, where else I am online, and which language this page is in.
 */
export function StructuredData({ content }: { content: Content }) {
  const { site, services, skillGroups, lang } = content;
  const inLanguage = lang === "no" ? "nb" : "en";
  const person = {
    "@type": "Person",
    "@id": "https://bayhans.github.io/portfolio/#bayan",
    name: site.name,
    givenName: site.firstName,
    jobTitle: site.title,
    description: site.description,
    url: site.url,
    email: `mailto:${site.email}`,
    image: "https://bayhans.github.io/portfolio/images/profile-pic.jpg",
    sameAs: [site.github, site.linkedin],
    knowsAbout: [...new Set(skillGroups.flatMap((g) => g.items))],
    makesOffer: services.items.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text },
    })),
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${site.url}#page`,
        url: site.url,
        name: `${site.name} · ${site.title}`,
        description: site.description,
        inLanguage,
        mainEntity: { "@id": person["@id"] },
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://bayhans.github.io/portfolio/#site",
          url: "https://bayhans.github.io/portfolio/",
          name: site.name,
          inLanguage: ["en", "nb"],
        },
      },
      person,
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
