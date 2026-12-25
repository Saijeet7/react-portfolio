import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from "@/types";

export const education: EducationItem[] = [
  {
    school: "University of Wolverhampton",
    degree: "Bachelor's degree, Information Technology",
    period: "2020 – 2022",
    detail: "Graduated",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Last Door",
    title: "Senior Frontend Developer and Project Lead",
    type: "Full-time",
    period: "2024 – Present",
    location: "Kathmandu · Remote",
    description:
      "I lead frontend work and delivery on client websites for travel, education and agency brands, from project setup and scoping through launch and later updates.",
    highlights: [
      "Designed and built sherpatashi.com from scratch",
      "Project lead on Discovery World Trekking, Nepal Alternative Treks, Himalaya Trip, Capstone Debate, Wild Yak Journeys, Nepal River Runner and Nature Excursion",
      "Development lead on filminnepal.com",
      "Trip pages for wildyakexpeditions.com in English, French and German",
      "Moved the Idealaya and Last Door agency sites from Gatsby to React",
      "Frontend for a confidential enterprise platform that loads, transforms and syncs asset data",
      "White-label and contract builds for clients in the US and Australia",
      "On-page and off-page SEO for Sherpa Tashi, Discovery World Trekking, Nepal Alternative Treks, Himalaya Trip, Nepal River Runner and Nature Excursion",
      "Web apps and products as well as websites, with backend work in PHP and Laravel",
    ],
  },
  {
    company: "Last Door",
    title: "Web Developer",
    type: "Full-time",
    period: "Sep 2022 – 2023",
    location: "Kathmandu · Remote",
    description:
      "Built page modules and full sites in HTML, SCSS and JavaScript on custom WordPress themes, with ACF, custom post types and Gravity Forms on the backend. Worked on accessibility (WCAG and ADA) and site performance.",
    highlights: ["Built almost all of the frontend for travelmaxguide.com"],
  },
  {
    company: "Last Door",
    title: "Web Developer Intern",
    type: "Internship",
    period: "Jun – Aug 2022",
    location: "Nepal · Hybrid",
    description:
      "Built page modules in HTML, SCSS and JavaScript, supported senior developers on client sites and handled content migration.",
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "HTML",
      "CSS and SCSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "styled-components",
    ],
  },
  {
    label: "WordPress",
    items: [
      "Custom themes",
      "ACF Pro",
      "Custom post types",
      "Gutenberg blocks",
      "Gravity Forms",
    ],
  },
  {
    label: "Practice",
    items: [
      "Figma to code",
      "Responsive layout",
      "Accessibility (WCAG)",
      "Performance",
      "Email templates",
      "On-page and off-page SEO",
    ],
  },
  {
    label: "Backend",
    items: ["PHP", "Laravel", "Firebase"],
  },
  {
    label: "AI",
    items: ["Cursor", "Claude", "Claude Code", "Prompting", "AI-assisted development"],
  },
  {
    label: "Delivery and tools",
    items: [
      "Project management",
      "Client communication",
      "Git",
      "Basecamp",
      "Slack",
      "Microsoft Azure",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Claude Code in action",
    issuer: "Claude Academy (Anthropic)",
    issued: "Dec 2026",
    credentialUrl: "/files/claude-code-in-action-badge.png",
    covered:
      "Steering long sessions, writing rules an agent follows, automating repeat work, and checking the result before trusting it.",
    badge: true,
    skills: ["Claude Code"],
  },
  {
    title: "Claude Code 101",
    issuer: "Claude Academy (Anthropic)",
    issued: "Dec 2026",
    credentialId: "58d06b1234b8bd802351efbe492131dd",
    covered:
      "Planning, building and reviewing code with an agent, managing its context, and extending it with subagents, skills, MCP and hooks.",
    credentialUrl: "https://academy.claude.com/verify/58d06b1234b8bd802351efbe492131dd",
    badge: true,
    skills: ["Claude Code"],
  },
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
    skills: ["React", "Django"],
  },
];
