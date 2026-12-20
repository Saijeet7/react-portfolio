import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router-dom";
import { ServerStyleSheet } from "styled-components";
import type { HelmetServerState } from "react-helmet-async";
import { App } from "@/app/App";
import { routes } from "@/app/routes";
import { SITE_URL } from "@/constants";
import { featuredProjects, projects } from "@/content";

export { SITE_URL };

/** Every page to build; only those with a priority go in the sitemap. */
export const pages: { path: string; priority?: string }[] = [
  { path: "/", priority: "1.0" },
  { path: "/project", priority: "0.9" },
  { path: "/about", priority: "0.8" },
  { path: "/resume", priority: "0.8" },
  { path: "/contact", priority: "0.7" },
  ...projects.map((project) => ({
    path: `/project/${project.slug}`,
    priority: featuredProjects.includes(project) ? "0.7" : undefined,
  })),
  { path: "/gym", priority: "0.3" },
  { path: "/404" },
];

export const render = async (path: string) => {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`${SITE_URL}${path}`));
  if (context instanceof Response) {
    throw new Error(`${path} redirected`);
  }
  const helmetContext: { helmet?: HelmetServerState } = {};
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(
      sheet.collectStyles(
        <StrictMode>
          <App helmetContext={helmetContext}>
            <StaticRouterProvider
              router={createStaticRouter(handler.dataRoutes, context)}
              context={context}
              hydrate={false}
            />
          </App>
        </StrictMode>,
      ),
    );
    const { helmet } = helmetContext;
    const head = helmet
      ? [helmet.title, helmet.meta, helmet.link, helmet.script]
          .map(String)
          .join("\n    ")
      : "";
    return { html, head, styles: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
};
