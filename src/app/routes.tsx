import type { RouteObject } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ResumePage } from "@/pages/ResumePage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import { ContactPage } from "@/pages/ContactPage";
import { GymPage } from "@/pages/GymPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

/*
 * Pages are imported directly, not lazily: they are small, and the HTML made at
 * build time only matches the browser's if both load the same modules in order.
 */
export const routes: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "resume", element: <ResumePage /> },
      { path: "project", element: <ProjectsPage /> },
      { path: "project/:slug", element: <ProjectDetailPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "gym", element: <GymPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
