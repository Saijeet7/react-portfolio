import type { NavItem, SeoDefaults, SocialLink } from "@/types";

export const SITE_URL = "https://saijeet.com";

export const seoDefaults: SeoDefaults = {
  siteName: "Saijeet Upadhyay",
  siteUrl: SITE_URL,
  defaultTitle: "Saijeet Upadhyay | Senior Frontend Developer, UI & Project Lead",
  defaultDescription:
    "Senior frontend developer, UI craftsman, and project lead based in Kathmandu, Nepal. Building polished interfaces, leading digital delivery, and shipping production web experiences.",
  twitterHandle: "@saijeet1999",
  ogImage: `${SITE_URL}/og-image.jpg`,
};

export const navItems: NavItem[] = [
  { label: "Home", path: "/", icon: "home" },
  { label: "About", path: "/about", icon: "user" },
  { label: "Resume", path: "/resume", icon: "file" },
  { label: "Projects", path: "/project", icon: "code" },
  { label: "Contact", path: "/contact", icon: "envelope" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Twitter",
    href: "https://twitter.com/saijeet1999",
    icon: "twitter",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/saijeet_7/",
    icon: "instagram",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saijeet-upadhyay-370b111a1/",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/Saijeet7",
    icon: "github",
  },
];

export const RESUME_PDF_PATH = "/resume/Saijeet-Upadhyay-Resume.pdf";
