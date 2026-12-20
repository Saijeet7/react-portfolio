// Writes a finished HTML file for every page, plus sitemap.xml. Runs after both Vite builds.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pages, render, SITE_URL } from "../dist-ssr/entry-server.js";

const template = await readFile("dist/index.html", "utf8");
const assets = await readdir("dist/assets");
const font = assets.find((file) => /^manrope-latin.*\.woff2$/.test(file));
const cssFile = assets.find((file) => file.endsWith(".css"));
if (!font || !cssFile) throw new Error("font or stylesheet missing from dist/assets");

// The stylesheet is tiny (the fonts), so it goes in the page instead of holding it up.
const css = (await readFile(`dist/assets/${cssFile}`, "utf8")).trim();
const appScript = template.match(/<script type="module"[^>]*><\/script>/)?.[0];
if (!appScript) throw new Error("app script missing from index.html");

// The app's script only adds behaviour to finished HTML, so it waits for the first paint, or two
// seconds after loading if the browser never reports one.
const appSrc = appScript.match(/src="([^"]+)"/)[1];
const loader = `(()=>{let on;const go=()=>{if(on)return;on=1;const s=document.createElement("script");s.type="module";s.src="${appSrc}";document.head.append(s)};try{new PerformanceObserver((l,o)=>{if(l.getEntriesByName("first-contentful-paint").length){o.disconnect();go()}}).observe({type:"paint",buffered:true})}catch{go()}addEventListener("load",()=>setTimeout(go,2000))})()`;

const base = template
  .replace(appScript, "")
  .replace("</body>", () => `  <script>${loader}</script>\n  </body>`)
  .replace(/\s*<link rel="stylesheet"[^>]*>/, "")
  .replace("</head>", () => `  <style>${css}</style>\n  </head>`);

const put = (text, marker, value) => {
  if (!text.includes(marker)) throw new Error(`${marker} missing from index.html`);
  return text.replace(marker, () => value);
};

for (const { path } of pages) {
  const { html, head, styles } = await render(path);
  let page = put(
    base,
    "<!--page-head-->",
    `${head}\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    ${styles}`,
  );
  page = put(page, "<!--page-body-->", html);

  const count = (pattern) => (page.match(pattern) ?? []).length;
  for (const [what, pattern] of [
    ["title", /<title/g],
    ["description", /name="description"/g],
    ["canonical", /rel="canonical"/g],
    ["h1", /<h1/g],
  ]) {
    if (count(pattern) !== 1) throw new Error(`${path}: ${count(pattern)} × ${what}`);
  }

  // Kept out of the way of real folders; public/.htaccess maps /about to _pages/about.html.
  const file = path === "/" ? "dist/index.html" : `dist/_pages${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}

// The security policy allows the two inline scripts by their fingerprints.
const inline = template.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!inline) throw new Error("theme script missing from index.html");
const hashes = [inline, loader].map(
  (script) => `'sha256-${createHash("sha256").update(script).digest("base64")}'`,
);
await writeFile(
  "dist/.htaccess",
  put(await readFile("dist/.htaccess", "utf8"), "'INLINE_SCRIPTS'", hashes.join(" ")),
);

const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter((page) => page.priority)
  .map(
    ({ path, priority }) =>
      `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
  );
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
await rm(`dist/assets/${cssFile}`);
await rm("dist-ssr", { recursive: true, force: true });
console.log(`${pages.length} pages written, ${urls.length} in the sitemap`);
