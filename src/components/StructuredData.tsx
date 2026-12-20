import type { Content } from "@/data/content";
import { htmlLang, pageUrl, siteRoot } from "@/lang";

const personId = `${siteRoot}#bayan`;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** For a service page: the service itself, its questions and answers, and where it sits in the site */
export function LandingStructuredData({ content, page }: { content: Content; page: "restaurants" | "logistics" }) {
  const { site, lang } = content;
  const l = content.landing[page];
  const url = pageUrl(page, lang);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: l.navLabel,
        serviceType: l.eyebrow,
        description: l.metaDescription,
        url,
        inLanguage: htmlLang[lang],
        provider: { "@type": "Person", "@id": personId, name: site.name, url: pageUrl("home", lang) },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: htmlLang[lang],
        mainEntity: l.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: pageUrl("home", lang) },
          { "@type": "ListItem", position: 2, name: l.navLabel, item: url },
        ],
      },
    ],
  };
  return <JsonLd data={data} />;
}

/**
 * Describes me and the page to search engines (schema.org JSON-LD):
 * who I am, what I do, where else I am online, and which language this page is in.
 */
export function StructuredData({ content }: { content: Content }) {
  const { site, services, skillGroups, lang } = content;
  const inLanguage = htmlLang[lang];
  const person = {
    "@type": "Person",
    "@id": personId,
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
          inLanguage: ["en", "nb", "ar"],
        },
      },
      person,
    ],
  };
  return <JsonLd data={data} />;
}
