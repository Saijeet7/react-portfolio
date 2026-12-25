import type { ProjectItem } from "@/types";
import investmentImg from "@/assets/images/investment.webp";
import todoImg from "@/assets/images/todolist.webp";
import weatherImg from "@/assets/images/weatherapp.webp";
import plantmanduImg from "@/assets/images/plantmandu.webp";
import techNepalImg from "@/assets/images/technepal.webp";
import blackjackImg from "@/assets/images/blackjack.webp";
import fifaImg from "@/assets/images/fifa.webp";
import reactMovieImg from "@/assets/images/react-movies.webp";
import threeJsImg from "@/assets/images/threejs.webp";
import discoveryWorldImg from "@/assets/images/discovery-world-trekking.webp";
import nepalAlternativeImg from "@/assets/images/nepal-alternative-treks.webp";
import himalayaTripImg from "@/assets/images/himalaya-trip.webp";
import capstoneDebateImg from "@/assets/images/capstone-debate.webp";
import wildYakImg from "@/assets/images/wild-yak-journeys.webp";
import wildYakExpeditionsImg from "@/assets/images/wild-yak-expeditions.webp";
import travelMaxImg from "@/assets/images/travel-max-guide.webp";
import nepalRiverImg from "@/assets/images/nepal-river-runner.webp";
import natureExcursionImg from "@/assets/images/nature-excursion.webp";
import sherpaTashiImg from "@/assets/images/sherpa-tashi.webp";
import filmInNepalImg from "@/assets/images/film-in-nepal.webp";
import idealayaImg from "@/assets/images/idealaya.webp";
import brawnberryImg from "@/assets/images/brawnberry.webp";
import noteloftImg from "@/assets/images/noteloft.webp";
import lastDoorImg from "@/assets/images/last-door.webp";

const WP_THEME = ["WordPress (custom theme)", "ACF", "JavaScript", "SCSS"];

export const projects: ProjectItem[] = [
  {
    id: "brawnberry",
    slug: "brawnberry",
    title: "Brawnberry",
    sector: "Web app · Fitness",
    year: "2026",
    summary:
      "A workout and food tracker with a camera form check that runs on the phone.",
    overview:
      "I train at the gym and wanted my workouts, food and progress in one place. Brawnberry makes a weekly plan, logs sets and cardio, tracks food and supplements, and shows strength and weight over time. It works without a connection and installs to a phone's home screen.",
    role: "Product, design and development",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "IndexedDB",
      "Firebase",
      "MediaPipe",
      "Gemini API",
    ],
    features: [
      "Workout logger with rest and cardio timers, supersets and drop sets",
      "Plan maker that builds a week from a few questions",
      "Form check that counts reps and gives spoken corrections; the video never leaves the device",
      "Food diary with barcode scanning, and AI estimates from a photo of a meal",
      "Optional Google sign-in to sync between devices",
    ],
    challenges:
      "A gym often has poor signal, and body tracking is personal. The app had to keep working offline and keep video private.",
    solutions:
      "Everything is saved on the device first and synced later. Body tracking runs in the browser, and only photos the user chooses to send go to the AI service.",
    live: "https://brawnberry.vercel.app/",
    image: brawnberryImg,
    imageName: "brawnberry",
    featured: false,
    product: true,
    imageAlt: "Brawnberry's Today screen with the day's workout, food and weight",
    phones: [
      {
        imageName: "phone-brawnberry-timer",
        alt: "A treadmill run being timed, with 11:36 to go and a pause button",
        caption: "Cardio timer",
      },
      {
        imageName: "phone-brawnberry-food",
        alt: "The food diary with calories left and protein, carbs and fat",
        caption: "Food diary",
      },
      {
        imageName: "phone-brawnberry-progress",
        alt: "Charts of body weight and estimated strength over time",
        caption: "Progress",
      },
    ],
    details: [
      {
        title: "More of what it does",
        items: [
          "A library of nearly 900 exercises with pictures and steps",
          "Form check for 18 exercises, from squats to planks, by camera or from a saved video",
          "Powerlifting blocks of 8 or 12 weeks, with a plate calculator and meet attempts",
          "Supplement tracking, food at home and a shopping list",
          "Import from notes, Hevy or Strong, and export to a spreadsheet or backup file",
        ],
      },
      {
        title: "How it's built",
        items: [
          "A React and TypeScript app that reads and writes to a database on the device, so every screen opens offline",
          "Firebase for sign-in and sync, with database rules that limit each person to their own data",
          "MediaPipe body tracking in the browser, with my own rules for counting reps and spotting faults",
          "One small server function for photo analysis, so the AI key never reaches the browser",
        ],
      },
      {
        title: "Privacy and testing",
        items: [
          "Form check video is never stored or sent",
          "In body check photos, the face is covered on the device and the person sees the result before sending",
          "Unit and browser tests cover workouts, food, offline use and accessibility, on laptop and phone sizes",
        ],
      },
    ],
  },
  {
    id: "noteloft",
    slug: "noteloft",
    title: "Noteloft",
    sector: "Web app · Notes",
    year: "2026",
    summary: "A quiet notes app that works the same on a laptop and a phone.",
    overview:
      "I moved from a Mac to Windows and missed the Notes app, so I built one for the browser. Noteloft has folders, checklists, tables, a small code editor and version history. It opens and saves without a connection, then syncs between devices.",
    role: "Product, design and development",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Tiptap", "IndexedDB", "Firebase"],
    features: [
      "Editor with headings, checklists, tables, highlights and code in 15 languages",
      "Search across every note, and a To-do screen that gathers all checklists",
      "Version history for each note, with preview and restore",
      "Sharing by a short code; the copy is encrypted in the browser first",
      "Optional Google sign-in to sync between devices",
    ],
    challenges:
      "The same note can be edited on two devices while one is offline, and no text should ever be lost.",
    solutions:
      "Notes live on the device first. When two versions differ, the app compares both with the last one they shared, and keeps both if the text changed on each side.",
    live: "https://noteloft.vercel.app/",
    image: noteloftImg,
    imageName: "noteloft",
    featured: false,
    product: true,
    imageAlt: "Noteloft on a laptop, with folders, a note list and an open note",
    phones: [
      {
        imageName: "phone-noteloft-list",
        alt: "The note list on a phone, with pinned notes first",
        caption: "Note list",
      },
      {
        imageName: "phone-noteloft-note",
        alt: "A note in dark mode with a checklist, a table and formatting buttons",
        caption: "Editing in dark mode",
      },
    ],
    details: [
      {
        title: "More of what it does",
        items: [
          "Folders inside folders, pinned notes and a 30-day Recently Deleted",
          "Markdown shortcuts as you type, and a highlighter in six colours",
          "Line numbers, automatic indenting and brackets in code blocks",
          "Export of one note as Markdown, or everything as a backup to import again",
        ],
      },
      {
        title: "How it's built",
        items: [
          "Next.js and TypeScript, with Tiptap as the base of the editor",
          "Every keystroke is saved on the device, and the screen only reads from there; sync runs beside it",
          "Each note has a revision number, and the database refuses a change that isn't based on the latest one",
        ],
      },
      {
        title: "Security and testing",
        items: [
          "Database rules limit each person to their own notes and check every write",
          "A strict content security policy, and pasted content is rebuilt from a list of allowed formats",
          "Tests run two devices against each other to check that sync never loses text, and also cover the database rules",
        ],
      },
    ],
  },
  {
    id: "sherpa-tashi",
    slug: "sherpa-tashi",
    title: "Sherpa Tashi",
    sector: "Mountaineering · Personal brand",
    year: "2026",
    summary:
      "Personal website for a 10-time Everest summiter. I designed and built it from a blank page.",
    overview:
      "Tashi Sherpa needed one place that tells his story: his climbs, his record on Everest and the businesses he runs. I designed the site, built the frontend and handled the launch myself. It's led by his own mountain photos, with a climbing timeline, his achievements, 25 expeditions and treks to join, and a section for his other ventures. I also did the site's SEO, both on page and off page.",
    role: "Design, development and SEO",
    stack: ["UI design", "Frontend development", "Responsive layout", "SEO"],
    features: [
      "Designed the visual system and page layouts before writing any code",
      "Built the full frontend, including the photo hero, video popup and climbing timeline",
      "Achievements, trips and ventures that are easy to update in the WordPress editor",
      "Tested and tuned the layout across phone, tablet and desktop",
      "On-page and off-page SEO",
    ],
    challenges:
      "A lifetime of climbing is a lot of material. The site had to stay readable and still feel personal.",
    solutions:
      "I settled the design first, then built against it closely, so the finished site matches what was agreed on screen.",
    live: "https://sherpatashi.com/",
    image: sherpaTashiImg,
    imageName: "sherpa-tashi",
    featured: true,
    imageAlt: "Sherpa Tashi website homepage",
  },
  {
    id: "dwt",
    slug: "discovery-world-trekking",
    title: "Discovery World Trekking",
    sector: "Travel · Trekking",
    year: "Since 2024",
    summary:
      "Private trekking company in Nepal. I lead the project and the frontend work.",
    overview:
      "Discovery World Trekking runs private treks on Nepal's main Himalayan routes for international travellers. I'm the project lead: I plan the work, handle client communication and build or review the frontend on key landing and trek pages. I also did the site's SEO, both on page and off page.",
    role: "Project lead and SEO",
    stack: ["Frontend development", "Project management", "SEO"],
    features: [
      "Trek pages built around how people research a trip, from overview to enquiry",
      "Landing pages and trek page templates",
      "Reviews, awards and clear enquiry buttons placed where they help",
      "Mobile layouts for travellers planning on their phones",
      "On-page and off-page SEO",
    ],
    challenges:
      "It's a large, busy site with real deadlines, lots of client feedback and a booking path that has to feel personal.",
    solutions:
      "A steady release rhythm, clear written scope for each change and frontend work checked against the brand and the enquiry goals.",
    live: "https://www.discoveryworldtrekking.com/",
    image: discoveryWorldImg,
    imageName: "discovery-world-trekking",
    featured: true,
    imageAlt: "Discovery World Trekking website homepage",
  },
  {
    id: "nat",
    slug: "nepal-alternative-treks",
    title: "Nepal Alternative Treks",
    sector: "Travel · Trekking",
    year: "2023",
    summary: "Trekking and expedition company. I led the frontend and ran the project.",
    overview:
      "Nepal Alternative Treks needed a site that could carry a lot of route information without feeling heavy. I led the frontend on a custom WordPress theme and ran the project from scope to launch. I also did the site's SEO, both on page and off page.",
    role: "Frontend lead, project lead and SEO",
    stack: [...WP_THEME, "SEO"],
    features: [
      "Custom WordPress theme with ACF-driven trek pages",
      "Homepage and trek templates built in vanilla JavaScript and SCSS",
      "Responsive trek and enquiry flows",
      "Project planning and client communication through launch",
      "On-page and off-page SEO",
    ],
    challenges:
      "Building the full frontend while also running the project, in a crowded trekking market.",
    solutions:
      "I kept the theme modular so content editors could build new trek pages without developer help.",
    live: "https://nepalalternativetreks.com/",
    image: nepalAlternativeImg,
    imageName: "nepal-alternative-treks",
    featured: true,
    imageAlt: "Nepal Alternative Treks website homepage",
  },
  {
    id: "himalaya-trip",
    slug: "himalaya-trip",
    title: "Himalaya Trip",
    sector: "Travel · Trekking",
    year: "2023",
    summary:
      "Himalayan travel company. Project lead and frontend, plus inner-page design updates after launch.",
    overview:
      "I led the Himalaya Trip build from start to finish: a custom WordPress theme, the frontend, launch, and then a round of inner-page design updates once the site was live. I also did the site's SEO, both on page and off page.",
    role: "Project lead, frontend lead and SEO",
    stack: [...WP_THEME, "SEO"],
    features: [
      "Custom WordPress theme in vanilla JavaScript and SCSS",
      "Trek and booking pages that work well on mobile",
      "Post-launch redesign of inner pages",
      "Ran the project from build through launch support",
      "On-page and off-page SEO",
    ],
    challenges:
      "Shipping the full site and then continuing to refine it while it was live.",
    solutions:
      "Planned post-launch changes as small releases so the live site was never disrupted.",
    live: "https://himalayatrip.com/",
    image: himalayaTripImg,
    imageName: "himalaya-trip",
    featured: true,
    imageAlt: "Himalaya Trip website homepage",
  },
  {
    id: "capstone-debate",
    slug: "capstone-debate",
    title: "Capstone Debate",
    sector: "Education · Hong Kong",
    year: "Since 2024",
    summary:
      "Debate and public speaking school in Hong Kong. I led the project and the frontend build.",
    overview:
      "Capstone Debate needed a site that matches the quality of its teaching. I led the project and built the frontend on a custom WordPress theme, then followed up with inner-page design updates. SEO wasn't part of my scope here.",
    role: "Project lead and frontend",
    stack: WP_THEME,
    features: [
      "Custom WordPress theme for programmes, coaches and enrolment",
      "Responsive layouts for parents and students on mobile",
      "Inner-page design updates after launch",
      "Project planning and client communication",
    ],
    challenges: "A premium education brand with high standards for detail.",
    solutions:
      "Close design-to-code matching and a short feedback loop with the client on every page.",
    live: "https://capstonedebate.com/",
    image: capstoneDebateImg,
    imageName: "capstone-debate",
    featured: true,
    imageAlt: "Capstone Debate website homepage",
  },
  {
    id: "wild-yak",
    slug: "wild-yak-journeys",
    title: "Wild Yak Journeys",
    sector: "Travel · Luxury",
    year: "Since 2024",
    summary: "Tailor-made Himalayan travel. I led the project and built the frontend.",
    overview:
      "Wild Yak Journeys sells private, high-end trips across the Himalaya. I led the project and built the frontend on a custom WordPress theme, then did inner-page design updates. SEO wasn't part of my scope here.",
    role: "Project lead and frontend",
    stack: WP_THEME,
    features: [
      "Destination and trip pages for a luxury travel brand",
      "Custom WordPress theme in vanilla JavaScript and SCSS",
      "Inner-page design updates after launch",
      "Project planning and client communication",
    ],
    challenges:
      "Keeping a high-end look consistent across a lot of destination and trip pages.",
    solutions:
      "Shared page components so every new destination page starts from the same design.",
    live: "https://wildyakjourneys.com/",
    image: wildYakImg,
    imageName: "wild-yak-journeys",
    featured: true,
    imageAlt: "Wild Yak Journeys website homepage",
  },
  {
    id: "wild-yak-expeditions",
    slug: "wild-yak-expeditions",
    title: "Wild Yak Expeditions",
    sector: "Mountaineering · Trekking",
    year: "2026",
    summary:
      "Expedition and trekking company in Nepal and the Alps. I work on the trip pages, in three languages.",
    overview:
      "Wild Yak Expeditions runs 8,000 m expeditions, peak climbs and treks in Nepal, and climbing and hiking in the Alps. I work on the new trip pages: building and fixing WordPress blocks, moving content onto the new design and preparing the English, French and German versions.",
    role: "Frontend developer",
    stack: [
      "WordPress (custom theme)",
      "Gutenberg blocks",
      "PHP",
      "JavaScript",
      "SCSS",
      "WPML",
    ],
    features: [
      "Custom blocks for the new expedition and trek pages",
      "Trip pages in English, French and German",
      "Departure dates, prices and reviews that stay readable on phones",
      "Content moved from client documents to the test site, then live",
    ],
    challenges:
      "Trip pages carry a lot: the route, dates, prices, what's included and reviews, in three languages with very different text lengths.",
    solutions:
      "One set of blocks shared by every trip and language, checked on phones where the longer French and German text is tightest.",
    live: "https://wildyakexpeditions.com/",
    image: wildYakExpeditionsImg,
    imageName: "wild-yak-expeditions",
    featured: true,
    imageAlt: "Wild Yak Expeditions website homepage",
  },
  {
    id: "film-in-nepal",
    slug: "film-in-nepal",
    title: "Film in Nepal",
    sector: "Film production",
    year: "Since 2024",
    summary:
      "Production services company for film and documentary crews. I was development lead.",
    overview:
      "Film in Nepal arranges permits, crews and locations for feature films, documentaries and branded content shot in Nepal. I was development lead on the team that built the site: services, remote production and location pages.",
    role: "Development lead",
    stack: ["Frontend development", "Team lead"],
    features: [
      "Homepage and service pages built around the company's showreel",
      "Sections for work, services, remote production and locations",
      "Set development priorities and reviewed the team's frontend work",
      "Responsive layouts for production enquiries",
    ],
    challenges:
      "Keeping the energy of a film brand while making services and locations easy to find.",
    solutions:
      "Agreed page priorities with the team up front and kept implementation close to the design.",
    live: "https://filminnepal.com/",
    image: filmInNepalImg,
    imageName: "film-in-nepal",
    featured: true,
    imageAlt: "Film in Nepal website homepage",
  },
  {
    id: "nepal-river-runner",
    slug: "nepal-river-runner",
    title: "Nepal River Runner",
    sector: "Travel · Rafting",
    year: "2025",
    summary: "Rafting and kayaking company. I led the project and built the frontend.",
    overview:
      "Nepal River Runner runs rafting and kayaking trips across Nepal. I led the project and built the frontend on a custom WordPress theme, then followed up with inner-page design updates. I also did the site's SEO, both on page and off page.",
    role: "Project lead, frontend and SEO",
    stack: [...WP_THEME, "SEO"],
    features: [
      "Custom WordPress theme for expeditions and day trips",
      "Trip discovery and enquiry flows that work on mobile",
      "Inner-page design updates after launch",
      "Project planning and client communication",
      "On-page and off-page SEO",
    ],
    challenges: "Lots of trip types, each with its own details, on one site.",
    solutions:
      "Flexible trip templates in ACF so each trip type shows the right information.",
    live: "https://nepalriverrunner.com/",
    image: nepalRiverImg,
    imageName: "nepal-river-runner",
    featured: true,
    imageAlt: "Nepal River Runner website homepage",
  },
  {
    id: "nature-excursion",
    slug: "nature-excursion",
    title: "Nature Excursion",
    sector: "Travel · Trekking",
    year: "2025",
    summary: "Licensed trekking agency in Nepal. I managed the project.",
    overview:
      "Nature Excursion is a licensed trekking agency. I managed the project: planning, client communication and making sure trek and tour pages shipped on time. Unlike most of my builds, this one didn't use a custom theme from our team. I also did the site's SEO, both on page and off page.",
    role: "Project lead and SEO",
    stack: ["Project management", "Client communication", "SEO"],
    features: [
      "Planned and tracked delivery milestones",
      "Main contact for the client throughout the build",
      "Reviewed trek and tour pages before release",
      "Ongoing improvements after launch",
      "On-page and off-page SEO",
    ],
    challenges:
      "Keeping a live site with many trek and tour pages moving forward on schedule.",
    solutions: "Small, regular releases and a single shared task list with the client.",
    live: "https://natureexcursion.com/",
    image: natureExcursionImg,
    imageName: "nature-excursion",
    featured: true,
    imageAlt: "Nature Excursion website homepage",
  },
  {
    id: "idealaya",
    slug: "idealaya",
    title: "Idealaya",
    sector: "Agency",
    year: "Since 2024",
    summary:
      "Kathmandu design and marketing agency. I moved their site from Gatsby to React.",
    overview:
      "Idealaya is a web design and digital marketing agency in Kathmandu. Their Gatsby site was getting hard to maintain, so I rebuilt it on a current React setup while keeping the existing design and content.",
    role: "Frontend developer",
    stack: ["React", "Gatsby", "Migration"],
    features: [
      "Rebuilt every page in React, matching the existing design",
      "Cleaner component structure that's easier to update",
      "Checked layout and performance against the old site",
      "Responsive fixes on key marketing pages",
    ],
    challenges:
      "Moving a live marketing site without visitors noticing anything had changed.",
    solutions:
      "Page-by-page migration with side-by-side comparison before switching over.",
    live: "https://idealaya.com/",
    image: idealayaImg,
    imageName: "idealaya",
    featured: true,
    imageAlt: "Idealaya website homepage",
  },
  {
    id: "last-door",
    slug: "last-door-solutions",
    title: "Last Door Solutions",
    sector: "Agency",
    year: "Since 2024",
    summary: "The agency I work at. I moved the site from Gatsby to React.",
    overview:
      "Last Door builds websites for clients in Nepal, the US and Australia. I migrated our own site from Gatsby to a current React setup, keeping the case studies and partnership pages intact.",
    role: "Frontend developer",
    stack: ["React", "Gatsby", "Migration"],
    features: [
      "Gatsby to React migration of a live agency site",
      "Updated components to current React patterns",
      "Kept case study and partnership content as it was",
      "Easier to maintain going forward",
    ],
    challenges:
      "Re-platforming the company's own site without losing any of its content or polish.",
    solutions:
      "Moved routes and components over carefully, then tidied the presentation without a full redesign.",
    live: "https://lastdoorsolutions.com/",
    image: lastDoorImg,
    imageName: "last-door",
    featured: true,
    imageAlt: "Last Door Solutions website homepage",
  },
  {
    id: "travel-max",
    slug: "travel-max-guide",
    title: "Travel Max Guide",
    sector: "Travel",
    year: "2022",
    summary: "Adventure travel company. I built almost all of the frontend.",
    overview:
      "One of my first full builds at Last Door. I wrote most of the frontend (90%+ of the HTML, CSS and JavaScript) for Travel Max Guide's custom WordPress theme, covering trek and destination pages.",
    role: "Frontend developer",
    stack: WP_THEME,
    features: [
      "Custom WordPress theme frontend",
      "Interactions in vanilla JavaScript, styles in SCSS",
      "Responsive trek and destination pages",
      "Theme structure that lets content grow cleanly",
    ],
    challenges: "Many trek and destination pages that all needed to feel consistent.",
    solutions: "A small set of reusable page patterns that every template is built from.",
    live: "https://travelmaxguide.com/",
    image: travelMaxImg,
    imageName: "travel-max-guide",
    featured: true,
    imageAlt: "Travel Max Guide website homepage",
  },
  {
    id: "react-movies",
    slug: "react-movies",
    title: "React Movies",
    sector: "Side project",
    year: "2021",
    summary: "Movie browsing app built with React hooks and styled-components.",
    overview:
      "A practice project for component composition and API-driven lists, with a consistent visual system in styled-components.",
    role: "Personal project",
    stack: ["React", "styled-components"],
    features: [
      "Browse movie listings from an API",
      "Responsive card layout",
      "Theme-aware styling",
    ],
    challenges: "Keeping the UI consistent across loading, empty and error states.",
    solutions: "Reusable card components and hooks for data fetching.",
    github: "https://github.com/Saijeet7/React-Movies",
    live: "https://659580761b17e41342e731f1--stellar-jalebi-92ad06.netlify.app/",
    image: reactMovieImg,
    imageName: "react-movies",
    featured: false,
    imageAlt: "React Movies app screenshot",
  },
  {
    id: "threejs",
    slug: "threejs-showcase",
    title: "Three.js Showcase",
    sector: "Side project",
    year: "2023",
    summary: "Interactive 3D scene in React with Three.js and Tailwind.",
    overview:
      "An experiment in embedding Three.js scenes inside a React app, with a focus on keeping the frame rate smooth.",
    role: "Personal project",
    stack: ["React", "Three.js", "Tailwind CSS"],
    features: [
      "Interactive 3D canvas",
      "Scene controlled from React",
      "Tailwind for the surrounding UI",
    ],
    challenges: "Rich visuals without dropping frames.",
    solutions: "Small, focused scenes and minimal React re-renders around the canvas.",
    github: "https://github.com/Saijeet7/threejs",
    live: "https://65958ee61b17e41e55e72f6d--shimmering-begonia-54862d.netlify.app/",
    image: threeJsImg,
    imageName: "threejs",
    featured: false,
    imageAlt: "Three.js showcase screenshot",
  },
  {
    id: "investment",
    slug: "investment-calculator",
    title: "Investment Calculator",
    sector: "Side project",
    year: "2023",
    summary: "Projects investment growth from a few simple inputs.",
    overview:
      "A small React calculator that turns contribution, rate and duration into a year-by-year growth table.",
    role: "Personal project",
    stack: ["React", "styled-components"],
    features: [
      "Year-by-year investment projection",
      "Clear results table",
      "Compact responsive layout",
    ],
    challenges: "Showing a lot of numbers without clutter.",
    solutions: "Inputs and results kept separate with a simple hierarchy.",
    github: "https://github.com/Saijeet7/investment-calculator-self/",
    live: "https://saijeet7.github.io/investment-calculator-self/",
    image: investmentImg,
    imageName: "investment",
    featured: false,
    imageAlt: "Investment Calculator screenshot",
  },
  {
    id: "weather",
    slug: "weather-app",
    title: "Weather App",
    sector: "Side project",
    year: "2021",
    summary: "Look up current weather for any city.",
    overview:
      "A React app that fetches and shows current conditions, with proper loading and empty states.",
    role: "Personal project",
    stack: ["React", "styled-components"],
    features: ["City search", "Condition cards", "Responsive layout"],
    challenges: "Handling loading and empty states well.",
    solutions: "Explicit async states with clear feedback for the user.",
    github: "https://github.com/Saijeet7/weather-app",
    live: "https://saijeet7.github.io/weather-app/",
    image: weatherImg,
    imageName: "weatherapp",
    featured: false,
    imageAlt: "Weather App screenshot",
  },
  {
    id: "todo",
    slug: "todo-list",
    title: "To-do List",
    sector: "Side project",
    year: "2023",
    summary: "Task list app for practising React state.",
    overview:
      "A classic to-do app used to practise list state, updates and simple interactions in React.",
    role: "Personal project",
    stack: ["React"],
    features: ["Add and complete tasks", "Predictable list updates", "Minimal UI"],
    challenges: "Keeping list behaviour predictable as items grow.",
    solutions: "Clear state updates and simple component boundaries.",
    github: "https://github.com/Saijeet7/To-do-List-React",
    live: "https://saijeet7.github.io/To-do-List-React/",
    image: todoImg,
    imageName: "todolist",
    featured: false,
    imageAlt: "To-do List app screenshot",
  },
  {
    id: "plantmandu",
    slug: "plantmandu",
    title: "Plantmandu",
    sector: "Template",
    year: "2023",
    summary: "Landing page template for a plant shop, in HTML, CSS and JavaScript.",
    overview:
      "A static template exploring layout rhythm, typography and section flow for a plant brand.",
    role: "Personal project",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Marketing landing sections", "Custom layout", "Responsive design"],
    challenges: "Making it visually interesting with plain HTML and CSS.",
    solutions: "Relied on spacing, type and section structure rather than effects.",
    github: "https://github.com/Saijeet7/Plantmandu",
    live: "https://659446707757fe0ee4c1c6a8--tech-nepal.netlify.app/",
    image: plantmanduImg,
    imageName: "plantmandu",
    featured: false,
    imageAlt: "Plantmandu template screenshot",
  },
  {
    id: "technepal",
    slug: "tech-nepal",
    title: "TechNepal",
    sector: "Template",
    year: "2022",
    summary: "Landing page template for a Nepali tech brand.",
    overview:
      "A plain HTML, CSS and JavaScript concept focused on hierarchy and clear calls to action.",
    role: "Personal project",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Multi-section landing page", "Brand-led layout", "Responsive grid"],
    challenges: "Presenting a tech brand with very few assets.",
    solutions: "Strong section hierarchy and clear calls to action.",
    github: "https://github.com/Saijeet7/Tech-Nepal",
    image: techNepalImg,
    imageName: "technepal",
    featured: false,
    imageAlt: "TechNepal template screenshot",
  },
  {
    id: "blackjack",
    slug: "black-jack",
    title: "Blackjack",
    sector: "Side project",
    year: "2021",
    summary: "Browser Blackjack game in vanilla JavaScript.",
    overview:
      "A playable card game, written to practise encoding rules and managing game state without a framework.",
    role: "Personal project",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Playable rounds", "Game logic in the browser", "Lightweight UI"],
    challenges: "Encoding the card rules clearly.",
    solutions: "Game logic kept separate from the UI.",
    github: "https://github.com/Saijeet7/Black-Jack",
    live: "https://saijeet-black-jack.netlify.app/",
    image: blackjackImg,
    imageName: "blackjack",
    featured: false,
    imageAlt: "Blackjack game screenshot",
  },
  {
    id: "fifa-eda",
    slug: "fifa19-eda",
    title: "FIFA 19 Player Data Analysis",
    sector: "University project",
    year: "2021",
    summary: "Exploratory data analysis of the FIFA 19 player dataset.",
    overview:
      "A university study of player attributes and patterns in the FIFA 19 dataset, written up as a report.",
    role: "Data analysis",
    stack: ["Python", "pandas", "Data visualisation"],
    features: [
      "Exploratory analysis of player attributes",
      "Written findings",
      "PDF report",
    ],
    challenges: "Finding meaningful patterns in a large dataset.",
    solutions: "Structured analysis steps with clear written conclusions.",
    github: "https://github.com/Saijeet7/EDA-FIFA19-Playerdata-Set",
    live: "https://github.com/Saijeet7/EDA-FIFA19-Playerdata-Set/blob/main/EDA_SaijeetUpadhyay.pdf",
    image: fifaImg,
    imageName: "fifa",
    featured: false,
    imageAlt: "FIFA 19 analysis report screenshot",
  },
];

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);
export const productProjects = projects.filter((project) => project.product);
export const archiveProjects = projects.filter(
  (project) => !project.featured && !project.product,
);

/** The project after this one among its own kind (client work, products or side projects); the last leads back to the first. */
export const getNextProject = (project: ProjectItem): ProjectItem => {
  const group = project.featured
    ? featuredProjects
    : project.product
      ? productProjects
      : archiveProjects;
  return group[(group.indexOf(project) + 1) % group.length] ?? project;
};

/** Shown on the home page, in this order. */
export const homeProjectSlugs = [
  "sherpa-tashi",
  "discovery-world-trekking",
  "capstone-debate",
  "film-in-nepal",
  "nepal-alternative-treks",
  "idealaya",
];

export const homeProjects = homeProjectSlugs
  .map((slug) => getProjectBySlug(slug))
  .filter((project): project is ProjectItem => Boolean(project));

/** Client work that isn't among the home page's selected projects. */
export const otherClientProjects = featuredProjects.filter(
  (project) => !homeProjects.includes(project),
);
