export interface NavItem {
  label: string;
  path: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "twitter" | "instagram" | "linkedin" | "github";
}

export interface ProfileContent {
  firstName: string;
  fullName: string;
  /** Short job title used in headers, schema and meta. */
  jobTitle: string;
  email: string;
  location: string;
  company: string;
  companyUrl: string;
  heroHeadline: string;
  heroIntro: string;
  aboutIntro: string;
  aboutBody: string[];
  /** The "Working with AI" section on the home page. */
  aiIntro: string;
  aiTools: { name: string; use: string }[];
  resumeIntro: string;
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
  location?: string;
  description: string;
  highlights?: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  credentialUrl?: string;
  /** Says "View badge" on the link instead of "View certificate". */
  badge?: boolean;
  skills: string[];
  /** What the course covered. */
  covered?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  sector: string;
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
  /** File name in src/assets/images, to find its smaller copies. */
  imageName: string;
  featured: boolean;
  /** His own product, shown apart from client work and side projects. */
  product?: boolean;
  /** Phone screenshots: names in src/assets/images that start with "phone-". */
  phones?: { imageName: string; alt: string; caption: string }[];
  /** Extra sections, shown after "What I did". */
  details?: { title: string; items: string[] }[];
  imageAlt: string;
}

export interface SeoDefaults {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  defaultDescription: string;
  twitterHandle: string;
  ogImage: string;
  ogImageAlt: string;
  locale: string;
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
  /** A dark area in both themes, and what is drawn on it. */
  band: string;
  bandText: string;
  bandMuted: string;
  bandLine: string;
  mesh: string;
}
