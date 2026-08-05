import { seoDefaults } from "@/constants";

interface BuildPageSeoArgs {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export const buildPageSeo = ({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: BuildPageSeoArgs) => {
  const fullTitle = title
    ? `${title} | ${seoDefaults.siteName}`
    : seoDefaults.defaultTitle;
  const canonical = `${seoDefaults.siteUrl}${path === "/" ? "" : path}`;

  return {
    title: fullTitle,
    description: description ?? seoDefaults.defaultDescription,
    canonical,
    image: image ?? seoDefaults.ogImage,
    noIndex,
  };
};

export const personJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saijeet Upadhyay",
  url: seoDefaults.siteUrl,
  jobTitle: "Senior Frontend Developer · Project Lead",
  email: "mailto:saijeet2022@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  sameAs: [
    "https://twitter.com/saijeet1999",
    "https://www.instagram.com/saijeet_7/",
    "https://www.linkedin.com/in/saijeet-upadhyay-370b111a1/",
    "https://github.com/Saijeet7",
  ],
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: seoDefaults.siteName,
  url: seoDefaults.siteUrl,
  description: seoDefaults.defaultDescription,
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${seoDefaults.siteUrl}${item.path === "/" ? "" : item.path}`,
  })),
});
