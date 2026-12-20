import { SITE_URL, seoDefaults, socialLinks } from "@/constants";
import { education, profile } from "@/content";
import type { ProjectItem } from "@/types";

interface BuildPageSeoArgs {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

const absoluteUrl = (path: string) =>
  `${seoDefaults.siteUrl}${path === "/" ? "/" : path}`;

export const truncate = (text: string, max = 158) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, "")}…`;
};

export const buildPageSeo = ({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: BuildPageSeoArgs) => ({
  title: title ? `${title} · ${seoDefaults.siteName}` : seoDefaults.defaultTitle,
  description: truncate(description ?? seoDefaults.defaultDescription),
  canonical: absoluteUrl(path),
  image: image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : seoDefaults.ogImage,
  noIndex,
});

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const personJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.fullName,
  givenName: "Saijeet",
  familyName: "Upadhyay",
  url: SITE_URL,
  image: seoDefaults.ogImage,
  jobTitle: profile.jobTitle,
  email: `mailto:${profile.email}`,
  worksFor: {
    "@type": "Organization",
    name: "Last Door Solutions",
    url: profile.companyUrl,
  },
  alumniOf: education.map((item) => ({
    "@type": "CollegeOrUniversity",
    name: item.school,
  })),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  knowsAbout: [
    "Frontend development",
    "WordPress theme development",
    "React",
    "JavaScript",
    "PHP",
    "Laravel",
    "Web application development",
    "TypeScript",
    "SCSS",
    "Web accessibility",
    "Search engine optimization",
    "Project management",
    "AI-assisted development",
    "Prompt engineering",
  ],
  sameAs: socialLinks.map((link) => link.href),
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: seoDefaults.siteName,
  url: SITE_URL,
  description: seoDefaults.defaultDescription,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const projectJsonLd = (project: ProjectItem) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: project.title,
  headline: `${project.title}: ${project.summary}`,
  description: project.overview,
  url: absoluteUrl(`/project/${project.slug}`),
  image: `${SITE_URL}${project.image}`,
  creator: { "@id": PERSON_ID },
  keywords: project.stack.join(", "),
  ...(project.live ? { sameAs: project.live } : {}),
});

export const projectListJsonLd = (projects: ProjectItem[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(`/project/${project.slug}`),
    name: project.title,
  })),
});
