import type { NavItem, SeoDefaults, SocialLink } from "@/types";

export const SITE_URL = "https://saijeet.com";

export const seoDefaults: SeoDefaults = {
  siteName: "Saijeet Upadhyay",
  siteUrl: SITE_URL,
  defaultTitle: "Saijeet Upadhyay · Senior Frontend Developer in Kathmandu",
  defaultDescription:
    "Saijeet Upadhyay is a senior frontend developer and project lead in Kathmandu, Nepal. 50+ websites for travel, education and agency clients, built with WordPress and React.",
  twitterHandle: "@saijeet1999",
  ogImage: `${SITE_URL}/og-image.jpg`,
  ogImageAlt: "Saijeet Upadhyay, senior frontend developer",
  locale: "en_US",
};

export const navItems: NavItem[] = [
  { label: "Work", path: "/project" },
  { label: "About", path: "/about" },
  { label: "Resume", path: "/resume" },
  { label: "Contact", path: "/contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "Saijeet Upadhyay",
    href: "https://www.linkedin.com/in/saijeet-upadhyay-370b111a1/",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    handle: "Saijeet7",
    href: "https://github.com/Saijeet7",
    icon: "github",
  },
  {
    label: "X (Twitter)",
    handle: "@saijeet1999",
    href: "https://twitter.com/saijeet1999",
    icon: "twitter",
  },
  {
    label: "Instagram",
    handle: "@saijeet_7",
    href: "https://www.instagram.com/saijeet_7/",
    icon: "instagram",
  },
];

export const RESUME_PDF_PATH = "/resume/Saijeet-Upadhyay-Resume.pdf";
