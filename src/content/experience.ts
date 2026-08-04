import type { CertificationItem, EducationItem, ExperienceItem, SkillItem } from "@/types";

export const education: EducationItem[] = [
  {
    school: "University of Wolverhampton",
    degree: "Bachelor's degree, Information Technology",
    period: "2020 — 2022",
    detail: "Graduated",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Client digital delivery (travel & education brands)",
    title: "Project Lead · Frontend Developer · UI",
    type: "Client delivery",
    period: "Ongoing",
    description:
      "Lead and build production websites end to end — owning frontend development, UI implementation, and project management. 50+ websites over 4 years, including many travel brands beyond the featured list. SEO and site optimization focus mainly from 2026.",
    highlights: [
      "50+ websites delivered over 4 years across travel, education, agency, and contract work",
      "Frontend development on many additional travel sites beyond featured case studies",
      "Designed and developed sherpatashi.com end to end from scratch — UI and frontend",
      "Development lead on filminnepal.com with the build team",
      "Project lead and frontend/UI delivery for Discovery World Trekking, Nepal Alternative Treks, Himalaya Trip, Capstone Debate, Wild Yak Journeys, Nepal River Runner, and Nature Excursion",
      "Custom WordPress theme development with vanilla JS and SCSS across most client builds (except Discovery World Trekking and Nature Excursion)",
      "UI-focused frontend work: layout systems, responsive interfaces, and interaction polish",
      "Pixel-perfect design-to-development workflow — translating Figma and design specs into production UI",
      "Collaboration with Microsoft Azure, Basecamp for task management, and Slack for team communication",
      "Complete frontend development for Travel Max Guide (2022)",
      "SEO work mainly from 2026 — site structure and optimization for discoverability",
      "Confidential white-label and contract projects for USA, Australia, and other international clients",
      "Frontend development on a confidential enterprise data load / transform / sync platform",
      "Migrated Idealaya and Last Door agency sites from Gatsby to modern React",
    ],
  },
  {
    company: "Enterprise data platform (confidential)",
    title: "Frontend Developer · UI",
    type: "Product",
    period: "Contract",
    description:
      "Contributed frontend and UI development on a confidential enterprise data platform for loading, transforming, and synchronizing operational data at scale.",
    highlights: [
      "Frontend interfaces for data load, transform, and sync workflows",
      "UI patterns for operational data pipelines and operator clarity",
      "Collaborated within a broader product and integration delivery team",
    ],
  },
  {
    company: "Last Door Solutions",
    title: "Web Developer (Junior) · Frontend & UI",
    type: "Full-time",
    period: "Dec 2022 — Present",
    description:
      "Build and maintain modern client interfaces with an emphasis on clean UI, frontend architecture, performance, and maintainable React. Includes migrating agency properties from Gatsby to the latest React stack.",
  },
  {
    company: "Last Door Solutions",
    title: "Web Developer · Frontend",
    type: "Internship",
    period: "Jun 2022 — Dec 2022",
    description:
      "Contributed to client website delivery, learned production frontend workflows, and shipped UI features across active projects.",
  },
];

export const skills: SkillItem[] = [
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "SCSS", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "styled-components", category: "frontend" },
  { name: "WordPress", category: "frontend" },
  { name: "UI Design", category: "frontend" },
  { name: "Responsive UI", category: "frontend" },
  { name: "Pixel-perfect UI", category: "frontend" },
  { name: "Figma", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "Microsoft Azure", category: "tools" },
  { name: "Basecamp", category: "tools" },
  { name: "Slack", category: "tools" },
  { name: "Project Lead", category: "other" },
  { name: "Project Management", category: "other" },
  { name: "SEO", category: "other" },
  { name: "Enterprise data UI", category: "other" },
  { name: "Python", category: "other" },
];

export const certifications: CertificationItem[] = [
  {
    title: "The Complete JavaScript Course 2025: From Zero to Expert!",
    issuer: "Udemy",
    issued: "May 2026",
    credentialId: "UC-e4d29870-14f9-4358-8ebe-bdf46afce320",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-e4d29870-14f9-4358-8ebe-bdf46afce320/",
    skills: ["JavaScript"],
  },
  {
    title: "Django with React | An Ecommerce Website",
    issuer: "Udemy",
    issued: "Jul 2022",
    credentialId: "UC-6c769a4c-3cf5-4813-94a8-3ef158891b2b",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-6c769a4c-3cf5-4813-94a8-3ef158891b2b/",
    skills: ["React.js", "Django"],
  },
];
