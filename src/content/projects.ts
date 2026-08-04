import type { ProjectItem } from "@/types";
import investmentImg from "@/assets/images/investment.webp";
import todoImg from "@/assets/images/todolist.webp";
import weatherImg from "@/assets/images/weatherapp.webp";
import plantmanduImg from "@/assets/images/plantmandu.webp";
import techNepalImg from "@/assets/images/technepal.webp";
import blackjackImg from "@/assets/images/blackjack.webp";
import sneakerImg from "@/assets/images/sneakernepal.webp";
import fifaImg from "@/assets/images/fifa.webp";
import reactMovieImg from "@/assets/images/react-movies.webp";
import threeJsImg from "@/assets/images/threejs.webp";
import discoveryWorldImg from "@/assets/images/discovery-world-trekking.webp";
import nepalAlternativeImg from "@/assets/images/nepal-alternative-treks.webp";
import himalayaTripImg from "@/assets/images/himalaya-trip.webp";
import capstoneDebateImg from "@/assets/images/capstone-debate.webp";
import wildYakImg from "@/assets/images/wild-yak-journeys.webp";
import travelMaxImg from "@/assets/images/travel-max-guide.webp";
import nepalRiverImg from "@/assets/images/nepal-river-runner.webp";
import natureExcursionImg from "@/assets/images/nature-excursion.webp";
import sherpaTashiImg from "@/assets/images/sherpa-tashi.webp";
import filmInNepalImg from "@/assets/images/film-in-nepal.webp";
import idealayaImg from "@/assets/images/idealaya.webp";
import lastDoorImg from "@/assets/images/last-door.webp";

export const projects: ProjectItem[] = [
  {
    id: "sherpa-tashi",
    slug: "sherpa-tashi",
    title: "Sherpa Tashi",
    year: "2026",
    summary:
      "Designed and developed from scratch — a cinematic personal site for mountaineer Tashi Sherpa, from concept through launch.",
    overview:
      "Sherpa Tashi is a personal brand site for a 10-time Everest summiteer. I owned the full build from scratch: visual design, frontend development, interaction, and delivery — shaping a dark cinematic experience that covers climbing timeline, achievements, and other ventures.",
    role: "Designer & Developer (End-to-End)",
    stack: [
      "UI Design",
      "Frontend Development",
      "From Scratch",
      "Delivery",
      "Responsive",
    ],
    features: [
      "Full design-to-development ownership from blank page to launch",
      "Cinematic hero storytelling with video and portrait focus",
      "Climbing timeline, achievements, and venture sections",
      "Responsive layout tuned for a premium personal brand",
    ],
    challenges:
      "Translating a lifetime of mountaineering into a clean digital narrative without losing emotion or clarity.",
    solutions:
      "Designed a focused visual system first, then built the full frontend so design intent and implementation stayed aligned end to end.",
    live: "https://sherpatashi.com/",
    image: sherpaTashiImg,
    featured: true,
    imageAlt: "Sherpa Tashi website homepage preview",
  },
  {
    id: "dwt",
    slug: "discovery-world-trekking",
    title: "Discovery World Trekking",
    year: "2024+",
    summary:
      "Led frontend delivery and project management for a private-trek platform serving international travelers across Nepal’s major Himalayan routes.",
    overview:
      "Discovery World Trekking is a production travel brand focused on private Himalayan adventures. As project lead, I owned delivery, frontend execution, and client communications — aligning design, development, and stakeholders so the experience stays polished, trustworthy, and ready for real traveler traffic.",
    role: "Project Lead / Manager",
    stack: [
      "Frontend",
      "Delivery",
      "Project Management",
      "Lead",
      "Client Communications",
    ],
    features: [
      "Trek discovery flows built for research-to-inquiry journeys",
      "Frontend implementation across key landing and trek experiences",
      "Trust signals through reviews, awards, and clear CTAs",
      "Responsive layouts for mobile travelers planning on the go",
    ],
    challenges:
      "Keeping a large travel site moving under real deadlines while balancing frontend quality, stakeholder feedback, and a booking path that feels private and premium.",
    solutions:
      "Led delivery cadence, coordinated client communications, and kept frontend work aligned with brand and conversion goals from scope through launch updates.",
    live: "https://www.discoveryworldtrekking.com/",
    image: discoveryWorldImg,
    featured: true,
    imageAlt: "Discovery World Trekking website homepage preview",
  },
  {
    id: "nat",
    slug: "nepal-alternative-treks",
    title: "Nepal Alternative Treks",
    year: "2023",
    summary:
      "Full frontend lead with project leadership and management for an alternative Himalayan trekking brand.",
    overview:
      "Built and led the frontend for Nepal Alternative Treks on a custom WordPress theme with vanilla JavaScript and SCSS. As project lead and manager, I owned delivery so route storytelling, structure, and UI quality worked as one system.",
    role: "Frontend Lead · Project Lead / Manager",
    stack: [
      "Custom WordPress Theme",
      "Vanilla JS",
      "SCSS",
      "Frontend Lead",
      "Project Management",
      "UI",
    ],
    features: [
      "Custom WordPress theme development with SCSS and vanilla JS",
      "Frontend leadership across homepage and trek experiences",
      "Responsive UI across trek and inquiry flows",
      "Project management from scope through delivery",
    ],
    challenges:
      "Delivering a full frontend system while also leading the project in a competitive trekking market.",
    solutions:
      "Owned frontend architecture on a custom theme, ran delivery as project lead, and kept UI and content structure aligned.",
    live: "https://nepalalternativetreks.com/",
    image: nepalAlternativeImg,
    featured: true,
    imageAlt: "Nepal Alternative Treks & Expedition homepage preview",
  },
  {
    id: "himalaya-trip",
    slug: "himalaya-trip",
    title: "Himalaya Trip",
    year: "2023",
    summary:
      "Project lead and frontend ownership with complete delivery and ongoing inner-page design updates.",
    overview:
      "Himalaya Trip is a travel platform for Himalayan adventures. I led the project end to end — frontend leadership on a custom WordPress theme (vanilla JS + SCSS), complete delivery, plus inner-page design updates and tweaks after launch.",
    role: "Project Lead / Manager · Frontend Lead",
    stack: [
      "Custom WordPress Theme",
      "Vanilla JS",
      "SCSS",
      "Delivery",
      "UI Updates",
      "Project Management",
    ],
    features: [
      "Complete project delivery from build through launch support",
      "Custom WordPress frontend with SCSS and vanilla JS",
      "Responsive UI across trek and booking surfaces",
      "Inner-page design updates and post-launch tweaks",
    ],
    challenges:
      "Shipping a full travel experience while staying responsible for delivery and continued design refinement.",
    solutions:
      "Ran delivery as project lead, built the custom theme frontend, and kept iterating on inner pages after go-live.",
    live: "https://himalayatrip.com/",
    image: himalayaTripImg,
    featured: true,
    imageAlt: "Himalaya Trip website homepage preview",
  },
  {
    id: "last-door",
    slug: "last-door-solutions",
    title: "Last Door Solutions",
    year: "2024+",
    summary:
      "Updated and migrated the Last Door agency site from Gatsby to the latest React stack.",
    overview:
      "Last Door Solutions is a digital agency site focused on exceptional web experiences and partnerships. I updated and migrated the frontend from Gatsby to modern React, keeping the agency voice intact while improving maintainability on the latest React ecosystem.",
    role: "Frontend Developer · Migration",
    stack: ["React", "Gatsby → React", "Migration", "Frontend Update", "Agency Site"],
    features: [
      "Gatsby-to-React migration for a production agency site",
      "Updated component structure for the latest React patterns",
      "Preserved case-study and partnership storytelling",
      "Cleaner long-term maintainability for ongoing updates",
    ],
    challenges:
      "Replatforming a live agency marketing site while protecting brand polish and content hierarchy.",
    solutions:
      "Migrated routes and UI into React carefully, then refined presentation so the site felt current without a full visual rewrite.",
    live: "https://lastdoorsolutions.com/",
    image: lastDoorImg,
    featured: true,
    imageAlt: "Last Door Solutions website homepage preview",
  },
  {
    id: "film-in-nepal",
    slug: "film-in-nepal",
    title: "Film in Nepal",
    year: "2024+",
    summary:
      "Development lead on a cinematic production-services site for Nepal’s film fixer and remote production brand.",
    overview:
      "Film in Nepal is a boutique production service company site for feature films, documentaries, and branded content. I was part of the development team and led delivery on the frontend experience — covering services, remote productions, and location storytelling.",
    role: "Development Lead · Frontend",
    stack: [
      "Frontend",
      "Development Lead",
      "UI Implementation",
      "Delivery",
      "Team Collaboration",
    ],
    features: [
      "Cinematic homepage and service storytelling",
      "Sections for work, services, remote production, and locations",
      "Frontend leadership within a collaborative build",
      "Responsive presentation for production inquiries",
    ],
    challenges:
      "Keeping a film brand’s energy while shipping a clear services and locations experience with the team.",
    solutions:
      "Led frontend development priorities, aligned implementation with design, and kept delivery moving across key marketing surfaces.",
    live: "https://filminnepal.com/",
    image: filmInNepalImg,
    featured: true,
    imageAlt: "Film in Nepal website homepage preview",
  },
  {
    id: "idealaya",
    slug: "idealaya",
    title: "Idealaya",
    year: "2024+",
    summary:
      "Updated and migrated the Idealaya agency site from Gatsby to the latest React stack.",
    overview:
      "Idealaya is a Kathmandu web design and digital marketing agency. I updated and migrated the site from Gatsby to modern React — modernizing the frontend architecture while preserving the brand’s clean visual identity and content structure.",
    role: "Frontend Developer · Migration",
    stack: ["React", "Gatsby → React", "Migration", "Frontend Update", "Performance"],
    features: [
      "Migration from Gatsby to the latest React setup",
      "Preserved brand storytelling and agency presentation",
      "Modernized frontend architecture and maintainability",
      "Responsive updates across key marketing pages",
    ],
    challenges:
      "Moving an established Gatsby marketing site to React without breaking brand feel or content structure.",
    solutions:
      "Planned a structured migration path, rebuilt pages in React, and validated layout and performance against the existing experience.",
    live: "https://idealaya.com/",
    image: idealayaImg,
    featured: true,
    imageAlt: "Idealaya agency website homepage preview",
  },
  {
    id: "capstone-debate",
    slug: "capstone-debate",
    title: "Capstone Debate",
    year: "2024+",
    summary:
      "Project lead with complete delivery and inner-page design updates for Hong Kong’s Capstone Debate institution site.",
    overview:
      "Capstone Debate needed a polished institutional web presence. I led the project and delivered the frontend on a custom WordPress theme using vanilla JavaScript and SCSS, including complete delivery ownership and inner-page design updates and tweaks. SEO was outside my scope on this project.",
    role: "Project Lead / Manager · Frontend Delivery",
    stack: [
      "Custom WordPress Theme",
      "Vanilla JS",
      "SCSS",
      "Delivery",
      "UI Updates",
      "Project Management",
    ],
    features: [
      "Custom WordPress theme frontend for an education brand",
      "Complete delivery ownership as project lead",
      "Inner-page design updates and refinements",
      "Responsive layouts for programs, coaches, and enroll journeys",
    ],
    challenges:
      "Matching a premium education brand while owning delivery and post-launch design polish without SEO ownership.",
    solutions:
      "Led frontend delivery on a custom theme and kept iterating on inner pages so the site stayed consistent with Capstone’s brand standards.",
    live: "https://capstonedebate.com/",
    image: capstoneDebateImg,
    featured: true,
    imageAlt: "Capstone Debate website homepage preview",
  },
  {
    id: "wild-yak",
    slug: "wild-yak-journeys",
    title: "Wild Yak Journeys",
    year: "2024+",
    summary:
      "Project lead and complete delivery for a luxury Himalayan travel brand, including inner-page design updates.",
    overview:
      "Wild Yak Journeys focuses on tailor-made and private Himalayan travel. I led the project and delivered the frontend on a custom WordPress theme with vanilla JS and SCSS — owning complete delivery and inner-page design updates and tweaks. SEO was not part of my scope here.",
    role: "Project Lead / Manager · Frontend Delivery",
    stack: [
      "Custom WordPress Theme",
      "Vanilla JS",
      "SCSS",
      "Delivery",
      "UI Updates",
      "Project Management",
    ],
    features: [
      "Luxury travel storytelling across destinations and premium trips",
      "Custom WordPress theme development",
      "Complete delivery as project lead",
      "Inner-page design updates and refinements",
    ],
    challenges:
      "Presenting a high-end travel brand cleanly while managing delivery and ongoing design tweaks.",
    solutions:
      "Owned frontend delivery on a custom theme and refined inner pages so the luxury positioning stayed consistent across the site.",
    live: "https://wildyakjourneys.com/",
    image: wildYakImg,
    featured: true,
    imageAlt: "Wild Yak Journeys website homepage preview",
  },
  {
    id: "travel-max",
    slug: "travel-max-guide",
    title: "Travel Max Guide",
    year: "2022",
    summary:
      "Complete frontend development on a custom WordPress theme with vanilla JavaScript and SCSS.",
    overview:
      "Travel Max Guide is an adventure travel brand for Nepal and beyond. I handled complete frontend development on a custom WordPress theme with vanilla JavaScript and SCSS — building the interface and theme structure for trek and destination experiences.",
    role: "Frontend Developer",
    stack: [
      "Custom WordPress Theme",
      "Vanilla JS",
      "SCSS",
      "Frontend",
      "UI",
    ],
    features: [
      "Complete custom WordPress frontend build",
      "Vanilla JS interactions and SCSS styling system",
      "Responsive layouts across trek and destination pages",
      "Maintainable theme structure for ongoing content updates",
    ],
    challenges:
      "Shipping a full frontend travel system with clear structure across many trek and destination surfaces.",
    solutions:
      "Delivered a maintainable custom theme frontend with consistent UI patterns so content could expand cleanly.",
    live: "https://travelmaxguide.com/",
    image: travelMaxImg,
    featured: true,
    imageAlt: "Travel Max Guide website homepage preview",
  },
  {
    id: "nepal-river-runner",
    slug: "nepal-river-runner",
    title: "Nepal River Runner",
    year: "2025",
    summary:
      "Project lead with complete delivery and inner-page design updates for a rafting and kayaking brand.",
    overview:
      "Nepal River Runner promotes rafting and kayaking expeditions across Nepal. I led the project and delivered the frontend on a custom WordPress theme using vanilla JS and SCSS — including complete delivery and inner-page design updates and tweaks.",
    role: "Project Lead / Manager · Frontend",
    stack: [
      "Custom WordPress Theme",
      "Vanilla JS",
      "SCSS",
      "Delivery",
      "UI Updates",
      "Project Management",
    ],
    features: [
      "Custom WordPress theme for expedition and day-trip flows",
      "Complete delivery ownership as project lead",
      "Responsive frontend for trip discovery and inquiries",
      "Inner-page design updates and refinements",
    ],
    challenges:
      "Balancing adventure-brand storytelling with delivery ownership and continued design polish.",
    solutions:
      "Led frontend delivery on a custom theme and kept refining pages so trip content stayed clear and usable.",
    live: "https://nepalriverrunner.com/",
    image: nepalRiverImg,
    featured: true,
    imageAlt: "Nepal River Runner website homepage preview",
  },
  {
    id: "nature-excursion",
    slug: "nature-excursion",
    title: "Nature Excursion",
    year: "2025",
    summary:
      "Project lead and manager for a licensed Nepal trekking agency site.",
    overview:
      "Nature Excursion is a licensed trekking agency platform. I served as project lead and manager — coordinating delivery and refining the experience for trek and tour journeys. Unlike the other WordPress custom-theme builds in this set, this project followed a different implementation path.",
    role: "Project Lead / Manager",
    stack: [
      "Project Management",
      "Lead",
      "Delivery",
      "Client Communications",
      "UI Coordination",
    ],
    features: [
      "Project leadership across delivery milestones",
      "Stakeholder coordination and client communications",
      "Delivery ownership for trek and tour surfaces",
      "Ongoing refinements for a production travel brand",
    ],
    challenges:
      "Keeping delivery moving on a live agency site with many trek and tour surfaces.",
    solutions:
      "Led the project with clear delivery ownership and kept key pages structured and usable for travelers.",
    live: "https://natureexcursion.com/",
    image: natureExcursionImg,
    featured: true,
    imageAlt: "Nature Excursion website homepage preview",
  },
  {
    id: "react-movies",
    slug: "react-movies",
    title: "React Movies",
    year: "2021",
    summary:
      "A movie discovery UI built with React hooks and styled-components.",
    overview:
      "A film browsing experience focused on component composition, API-driven lists, and a cohesive visual system with styled-components.",
    role: "Frontend Developer",
    stack: ["React", "React Hooks", "Styled Components"],
    features: [
      "Browse and explore movie listings",
      "Responsive card-based layout",
      "Theme-aware styled-components styling",
    ],
    challenges: "Keeping UI consistent while handling dynamic movie data states.",
    solutions:
      "Reusable card patterns and hooks-based data flow for clearer state handling.",
    github: "https://github.com/Saijeet7/React-Movies",
    live: "https://659580761b17e41342e731f1--stellar-jalebi-92ad06.netlify.app/",
    image: reactMovieImg,
    featured: false,
    imageAlt: "React Movies project screenshot",
  },
  {
    id: "threejs",
    slug: "threejs-showcase",
    title: "Three.js Showcase",
    year: "2023",
    summary: "An interactive 3D experiment combining React, Three.js, and Tailwind.",
    overview:
      "A playground for embedding interactive Three.js scenes inside React, exploring motion, composition, and browser performance.",
    role: "Frontend Developer",
    stack: ["React", "Three.js", "Tailwind CSS"],
    features: [
      "Interactive 3D canvas",
      "React-driven scene composition",
      "Utility-first styling with Tailwind",
    ],
    challenges: "Keeping visuals rich without tanking frame rates.",
    solutions: "Focused scenes and lean React controls around the canvas.",
    github: "https://github.com/Saijeet7/threejs",
    live: "https://65958ee61b17e41e55e72f6d--shimmering-begonia-54862d.netlify.app/",
    image: threeJsImg,
    featured: false,
    imageAlt: "Three.js project screenshot",
  },
  {
    id: "investment",
    slug: "investment-calculator",
    title: "Investment Calculator",
    year: "2023",
    summary: "A React utility for projecting investment growth from simple inputs.",
    overview:
      "A focused calculator that turns contribution and rate inputs into clear growth projections with a lightweight React UI.",
    role: "Frontend Developer",
    stack: ["React", "React Hooks", "Styled Components"],
    features: [
      "Input-driven investment projections",
      "Clear results presentation",
      "Compact responsive layout",
    ],
    challenges: "Showing numbers clearly without visual clutter.",
    solutions: "Separated controls from results and kept hierarchy minimal.",
    github: "https://github.com/Saijeet7/investment-calculator-self/",
    live: "https://saijeet7.github.io/investment-calculator-self/",
    image: investmentImg,
    featured: false,
    imageAlt: "Investment Calculator project screenshot",
  },
  {
    id: "weather",
    slug: "weather-app",
    title: "Weather App",
    year: "2021",
    summary: "A compact weather lookup interface built with React.",
    overview:
      "Fetches and displays conditions in a readable, responsive layout with hooks-based data handling.",
    role: "Frontend Developer",
    stack: ["React", "React Hooks", "Styled Components"],
    features: ["City-based weather lookup", "Clean condition cards", "Responsive layout"],
    challenges: "Handling loading and empty states gracefully.",
    solutions: "Explicit async UI states with clear user feedback.",
    github: "https://github.com/Saijeet7/weather-app",
    live: "https://saijeet7.github.io/weather-app/",
    image: weatherImg,
    featured: false,
    imageAlt: "Weather App project screenshot",
  },
  {
    id: "todo",
    slug: "todo-list",
    title: "To Do List",
    year: "2021",
    summary: "A task list app exploring React state and interaction patterns.",
    overview:
      "A classic todo experience used to practice list state, updates, and a minimal interaction model in React.",
    role: "Frontend Developer",
    stack: ["React", "React Hooks", "Styled Components"],
    features: ["Add and complete tasks", "Predictable list interactions", "Minimal UI"],
    challenges: "Keeping list behavior predictable as items grow.",
    solutions: "Clear state updates and simple component boundaries.",
    github: "https://github.com/Saijeet7/Todo-List",
    live: "https://saijeet7.github.io/Todo-List/",
    image: todoImg,
    featured: false,
    imageAlt: "To Do List project screenshot",
  },
  {
    id: "plantmandu",
    slug: "plantmandu",
    title: "Plantmandu Template",
    year: "2023",
    summary: "A botanical brand marketing template in HTML, CSS, and JavaScript.",
    overview:
      "A static template exploring plant-brand storytelling through layout rhythm, typography, and section flow.",
    role: "Frontend Developer",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Marketing landing sections", "Custom layout composition", "Responsive design"],
    challenges: "Creating visual interest with vanilla tools only.",
    solutions: "Leaned on spacing, type, and narrative section structure.",
    github: "https://github.com/Saijeet7/Plantmandu",
    live: "https://659446707757fe0ee4c1c6a8--tech-nepal.netlify.app/",
    image: plantmanduImg,
    featured: false,
    imageAlt: "Plantmandu template screenshot",
  },
  {
    id: "technepal",
    slug: "tech-nepal",
    title: "TechNepal Template",
    year: "2022",
    summary: "A technology brand landing template with structured sections and CTAs.",
    overview:
      "A vanilla frontend concept for a Nepal tech brand — focused on hierarchy, clarity, and conversion-oriented layout.",
    role: "Frontend Developer",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Multi-section landing layout", "Brand-focused presentation", "Responsive grid"],
    challenges: "Communicating a tech brand with limited assets.",
    solutions: "Strong section hierarchy and clear calls to action.",
    github: "https://github.com/Saijeet7/Tech-Nepal",
    live: "https://659445737757fe0e3ec1c27b--tech-nepal.netlify.app/",
    image: techNepalImg,
    featured: false,
    imageAlt: "TechNepal template screenshot",
  },
  {
    id: "blackjack",
    slug: "black-jack",
    title: "Blackjack",
    year: "2021",
    summary: "A browser Blackjack game built with vanilla JavaScript.",
    overview:
      "A playable card game focused on encoding rules, managing round state, and keeping the UI lightweight.",
    role: "Frontend Developer",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Playable Blackjack rounds", "Client-side game logic", "Lightweight UI"],
    challenges: "Encoding card rules clearly in client-side JS.",
    solutions: "Separated game logic from presentation for easier iteration.",
    github: "https://github.com/Saijeet7/Black-Jack",
    live: "https://saijeet-black-jack.netlify.app/",
    image: blackjackImg,
    featured: false,
    imageAlt: "Blackjack game screenshot",
  },
  {
    id: "sneakernepal",
    slug: "sneaker-nepal",
    title: "Sneaker Nepal",
    year: "2021",
    summary: "A React storefront template for a sneaker brand concept.",
    overview:
      "Explores e-commerce product presentation with styled-components — product focus, brand story, and responsive cards.",
    role: "Frontend Developer",
    stack: ["React", "React Hooks", "Styled Components"],
    features: ["Product-focused layout", "Brand storytelling sections", "Responsive cards"],
    challenges: "Presenting products cleanly without a full commerce backend.",
    solutions: "Template-first experience with reusable product UI patterns.",
    github: "https://github.com/Saijeet7/SneakerNepal",
    live: "https://65957ea7b5a15f0a4035a85b--stellar-jalebi-92ad06.netlify.app/",
    image: sneakerImg,
    featured: false,
    imageAlt: "Sneaker Nepal project screenshot",
  },
  {
    id: "fifa-eda",
    slug: "fifa19-eda",
    title: "FIFA 19 Player Data EDA",
    year: "2021",
    summary: "Exploratory analysis of the FIFA 19 player dataset.",
    overview:
      "An analytical study of player attributes and patterns from FIFA 19 data, documented as a research PDF.",
    role: "Data Analyst",
    stack: ["Python", "EDA", "Data Visualization"],
    features: [
      "Exploratory analysis of player attributes",
      "Documented insights",
      "PDF research deliverable",
    ],
    challenges: "Finding meaningful patterns in a large sports dataset.",
    solutions: "Structured EDA steps with clear written findings.",
    github: "https://github.com/Saijeet7/EDA-FIFA19-Playerdata-Set",
    live: "https://github.com/Saijeet7/EDA-FIFA19-Playerdata-Set/blob/main/EDA_SaijeetUpadhyay.pdf",
    image: fifaImg,
    featured: false,
    imageAlt: "FIFA 19 EDA project screenshot",
  },
];

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);
export const archiveProjects = projects.filter((project) => !project.featured);
