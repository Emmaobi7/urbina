import { readFile, writeFile } from "node:fs/promises";
import { build, loadEnv } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const { SITE_URL } = loadEnv("production", process.cwd(), "SITE_URL");
const origin = SITE_URL ? new URL(SITE_URL) : null;
if (
  origin &&
  (origin.protocol !== "https:" || origin.href !== origin.origin + "/")
)
  throw Error(
    "SITE_URL must be an HTTPS origin with no path, credentials, query or hash.",
  );

// Render the same component tree as the client, without a production server.
await build({
  configFile: false,
  logLevel: "error",
  publicDir: false,
  build: {
    ssr: "src/App.tsx",
    outDir: "node_modules/.cache/urbina-render",
    rollupOptions: { output: { entryFileNames: "page.mjs" } },
  },
});
const { App } = await import("../node_modules/.cache/urbina-render/page.mjs");
const markup = renderToString(createElement(App)).replace(
  /^(?:<link rel="preload"[^>]+>)+/,
  "",
);
let html = await readFile("dist/index.html", "utf8");
html = html.replace(
  '<div id="root"></div>',
  () => '<div id="root">' + markup + "</div>",
);
const tags = origin
  ? '<link rel="canonical" href="' +
    origin.href +
    '"><meta property="og:url" content="' +
    origin.href +
    '">'
  : '<meta name="robots" content="noindex,nofollow">';
if (origin) {
  html = html.replace(
    'content="/share.jpg"',
    'content="' + origin.origin + '/share.jpg"',
  );
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      origin.href +
      "</loc></url></urlset>",
  );
}
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (origin ? "Sitemap: " + origin.href + "sitemap.xml\n" : ""),
);
await writeFile("dist/index.html", html.replace("</head>", tags + "</head>"));
