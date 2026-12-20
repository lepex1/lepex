import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { renderHtml } from "./scripts/html-partials.mjs";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// Mirrors vercel.json "trailingSlash": true, which only the Vercel host applies.
const trailingSlash = () => (req, res, next) => {
  const [path, query] = req.url.split("?");
  if (path.endsWith("/") || /\.[^/]+$/.test(path)) return next();
  res.writeHead(308, { Location: `${path}/${query ? `?${query}` : ""}` });
  res.end();
};

// The two Rollup HTML inputs are processed and rewritten by Vite (hashed CSS/font links).
// For gradient-text that processed output gets replaced below with the rendered source so
// the page keeps byte-for-byte parity with the old verbatim copy. The other pages are
// emitted as plain assets so Vite does not rewrite their relative CSS/image links either.
const rollupInputs = {
  main: "index.html",
  gradient: "portfolio/gradient-text/index.html",
};

function findPortfolioPages(dir) {
  const pages = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) pages.push(...findPortfolioPages(full));
    else if (entry.name === "index.html") pages.push(path.relative(rootDir, full).split(path.sep).join("/"));
  }
  return pages.sort();
}

const portfolioPages = findPortfolioPages(path.join(rootDir, "portfolio"));

const htmlPartials = () => ({
  name: "html-partials",
  // Dev server and Rollup HTML inputs.
  transformIndexHtml: {
    order: "pre",
    handler(html, ctx) {
      return renderHtml(html, ctx.filename ?? ctx.originalUrl ?? ctx.path);
    },
  },
  // Emitted after Vite's own HTML plugin ran.
  generateBundle: {
    order: "post",
    handler(_options, bundle) {
      for (const rel of portfolioPages) {
        const rendered = renderHtml(fs.readFileSync(path.join(rootDir, rel), "utf8"), rel);
        const emitted = bundle[rel];
        if (emitted && emitted.type === "asset") emitted.source = rendered;
        else this.emitFile({ type: "asset", fileName: rel, source: rendered });
      }
    },
  },
});

export default defineConfig({
  appType: "mpa",
  plugins: [
    {
      name: "trailing-slash",
      configureServer(server) {
        server.middlewares.use(trailingSlash());
      },
      configurePreviewServer(server) {
        server.middlewares.use(trailingSlash());
      },
    },
    htmlPartials(),
    viteStaticCopy({
      targets: [
        { src: "css/*", dest: "." },
        { src: "js/*", dest: "." },
        { src: "images/*", dest: "." },
        { src: "fonts/*", dest: "." },
        { src: "favicon/*", dest: "." },
        { src: "assets/**/*", dest: "." },
        { src: "sw.js", dest: "." },
        { src: "404.html", dest: "." },
        { src: "robots.txt", dest: "." },
        { src: "sitemap.xml", dest: "." },
        // HTML pages are emitted by htmlPartials (or are Rollup inputs), so only assets are copied.
        { src: ["portfolio/**/*", "!portfolio/**/*.html"], dest: "." },
      ],
    }),
  ],
  build: {
    rollupOptions: {
      input: rollupInputs,
    },
  },
});
