export interface NavItem {
  label: string;
  path: string;
  icon: "home" | "user" | "file" | "code" | "envelope";
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "twitter" | "instagram" | "linkedin" | "github";
}

export interface ProfileContent {
  firstName: string;
  fullName: string;
  role: string;
  email: string;
  location: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  aboutTitle: string;
  aboutDescription: string;
  resumeTitle: string;
  resumeBriefTitle: string;
  resumeBriefSubtitle: string;
  resumeBriefDescription: string;
  contactTitle: string;
  projectsTitle: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  title: string;
  type: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface SkillItem {
  name: string;
  category: "frontend" | "tools" | "other";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  credentialId: string;
  credentialUrl?: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  year: string;
  summary: string;
  overview: string;
  role: string;
  stack: string[];
  features: string[];
  challenges: string;
  solutions: string;
  github?: string;
  live?: string;
  image: string;
  featured: boolean;
  imageAlt: string;
}

export interface SeoDefaults {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  defaultDescription: string;
  twitterHandle: string;
  ogImage: string;
}

export type ThemeMode = "dark" | "light";

export interface AppTheme {
  mode: ThemeMode;
  body: string;
  bodyGradient: string;
  fontColor: string;
  fontColorLight: string;
  borderColor: string;
  borderLight: string;
  shadow: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  surface: string;
  surfaceElevated: string;
  muted: string;
  focusRing: string;
  glass: string;
  cardBorder: string;
  navBg: string;
  mesh: string;
}
