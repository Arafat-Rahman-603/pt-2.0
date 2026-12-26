import { getPage, site, socials } from "@/lib/content";

/** Next.js App Router metadata built from portfolio.json */
export function buildMetadata() {
  return {
    metadataBase: new URL(site.url),
    applicationName: "Arafat Codes Portfolio",
    category: "technology",
    title: { default: site.title, template: site.titleTemplate },
    description: site.description,
    keywords: site.keywords,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    verification: { google: site.googleVerification },
    alternates: { canonical: "/" },
    icons: {
      apple: "/icons/apple-touch-icon.png",
    },
    openGraph: {
      title: site.title,
      description: site.shortDescription,
      url: site.url,
      siteName: `${site.name} Portfolio`,
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: "Arafat Rahman — Full-Stack Developer, AI & Automation Engineer",
        },
      ],
      locale: site.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.shortDescription,
      images: [site.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport = {
  themeColor: "#030712",
  colorScheme: "dark",
};

/** Schema.org JSON-LD graph (ProfilePage, Person, WebSite, ItemList, BreadcrumbList) */
export function buildJsonLd() {
  const home = getPage("home");
  const featuredCount = home.projects.featuredCount ?? 5;
  const featuredProjects = home.projects.items.slice(0, featuredCount);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profilepage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "en-US",
        mainEntity: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: "Arafat Codes",
        jobTitle: site.role,
        url: site.url,
        image: `${site.url}${site.profileImage}`,
        email: "mailto:arafat.rahman.6003@gmail.com",
        description: site.shortDescription,
        worksFor: {
          "@type": "Organization",
          name: "Manageo",
          url: "https://manageo.axiomixs.com/",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        sameAs: socials.map((s) => s.href),
        knowsAbout: site.knowsAbout,
        gender: "Male",
        nationality: { "@type": "Country", name: site.country },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: `${site.name} Portfolio`,
        url: site.url,
        publisher: { "@id": `${site.url}/#person` },
        inLanguage: "en-US",
        description: `Portfolio website of ${site.name}, ${site.role}.`,
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#projects`,
        name: "Featured Projects by Arafat Rahman",
        itemListElement: featuredProjects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: p.title,
            description: p.description,
            url: p.live || site.url,
            applicationCategory: p.category,
            author: { "@id": `${site.url}/#person` },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url }],
      },
    ],
  };
}
