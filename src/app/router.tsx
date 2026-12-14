import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { PageSkeleton } from "@/components/ui/PageSkeleton";

const HomePage = lazy(() =>
  import("@/pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage })),
);
const ResumePage = lazy(() =>
  import("@/pages/ResumePage").then((m) => ({ default: m.ResumePage })),
);
const ProjectsPage = lazy(() =>
  import("@/pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import("@/pages/ProjectDetailPage").then((m) => ({
    default: m.ProjectDetailPage,
  })),
);
const ContactPage = lazy(() =>
  import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage })),
);
const GymPage = lazy(() =>
  import("@/pages/GymPage").then((m) => ({ default: m.GymPage })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

const withSuspense = (element: ReactNode) => (
  <Suspense fallback={<PageSkeleton />}>{element}</Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: "about", element: withSuspense(<AboutPage />) },
      { path: "resume", element: withSuspense(<ResumePage />) },
      { path: "project", element: withSuspense(<ProjectsPage />) },
      { path: "project/:slug", element: withSuspense(<ProjectDetailPage />) },
      { path: "contact", element: withSuspense(<ContactPage />) },
      { path: "gym", element: withSuspense(<GymPage />) },
      { path: "*", element: withSuspense(<NotFoundPage />) },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
