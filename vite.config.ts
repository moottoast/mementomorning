/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import type { Plugin } from "vite";
import { PageShell } from "./src/components/PageShell";
import {
  AboutPage,
  FaqPage,
  MementoMoriPage,
  PrivacyPage,
} from "./src/pages/StaticPages";
import {
  canonicalUrl,
  publicRoutes,
  SITE_NAME,
  SITE_URL,
  socialImageUrl,
  structuredData,
  type PublicRoute,
  type RouteId,
} from "./src/seo/routes";

const HEAD_START = "<!-- seo:start -->";
const HEAD_END = "<!-- seo:end -->";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeJsonForHtml(value: unknown) {
  return JSON.stringify(value).replaceAll("</", "<\\/");
}

function formatSitemapDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getLastModifiedDate() {
  let lastModified = 0;

  try {
    const output = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", "src", "index.html", "public"],
      { encoding: "utf8" }
    ).trim();

    if (output) {
      lastModified = Math.max(lastModified, new Date(output).getTime());
    }
  } catch {
    lastModified = Date.now();
  }

  for (const filePath of collectSourceFiles(["src", "index.html", "public"])) {
    lastModified = Math.max(lastModified, statSync(filePath).mtime.getTime());
  }

  return new Date(lastModified || Date.now());
}

function collectSourceFiles(entries: string[]) {
  const files: string[] = [];

  for (const entry of entries) {
    const stats = statSync(entry);

    if (stats.isDirectory()) {
      for (const child of readdirSync(entry)) {
        files.push(...collectSourceFiles([path.join(entry, child)]));
      }
    } else {
      files.push(entry);
    }
  }

  return files;
}

function renderHead(route: PublicRoute) {
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const url = canonicalUrl(route.path);
  const escapedUrl = escapeHtml(url);
  const escapedImageUrl = escapeHtml(socialImageUrl());

  return [
    HEAD_START,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${escapedUrl}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapedUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:image" content="${escapedImageUrl}" />`,
    `<script type="application/ld+json" data-seo="structured-data">${escapeJsonForHtml(
      structuredData()
    )}</script>`,
    HEAD_END,
  ].join("\n    ");
}

function applyRouteHead(html: string, route: PublicRoute) {
  const head = renderHead(route);
  const existingHead = new RegExp(`${HEAD_START}[\\s\\S]*?${HEAD_END}`);

  if (existingHead.test(html)) {
    return html.replace(existingHead, head);
  }

  return html.replace("</head>", `    ${head}\n  </head>`);
}

const staticPageComponents: Partial<Record<RouteId, ComponentType>> = {
  about: AboutPage,
  mementoMori: MementoMoriPage,
  faq: FaqPage,
  privacy: PrivacyPage,
};

function renderStaticRouteBody(route: PublicRoute) {
  if (route.id === "home") {
    return renderToString(
      createElement(
        PageShell,
        {
          centered: true,
          children: [
            createElement(
              "h1",
              { className: "sr-only", key: "heading" },
              SITE_NAME
            ),
            createElement(
              "p",
              {
                className: "text-secondary text-sm tracking-wide",
                role: "status",
                key: "status",
              },
              "..."
            ),
          ],
        }
      )
    );
  }

  const StaticPage = staticPageComponents[route.id];

  if (!StaticPage) {
    return "";
  }

  return renderToString(
    createElement(
      PageShell,
      { children: createElement(StaticPage) }
    )
  );
}

function applyPrerenderedBody(html: string, body: string) {
  if (!body) {
    return html;
  }

  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

function renderSitemap(lastModified: Date) {
  const lastmod = formatSitemapDate(lastModified);
  const urls = publicRoutes
    .map(
      (route) => `  <url>
    <loc>${canonicalUrl(route.path)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", SITE_URL).toString()}
`;
}

function seoFoundationPlugin(): Plugin {
  return {
    name: "memento-morning-seo-foundation",
    transformIndexHtml(html) {
      return applyRouteHead(html, publicRoutes[0]);
    },
    async closeBundle() {
      const outDir = path.resolve("dist");
      const indexPath = path.join(outDir, "index.html");
      const indexHtml = await readFile(indexPath, "utf8");
      const lastModified = getLastModifiedDate();

      await Promise.all([
        writeFile(path.join(outDir, "sitemap.xml"), renderSitemap(lastModified)),
        writeFile(path.join(outDir, "robots.txt"), renderRobotsTxt()),
        writeFile(
          indexPath,
          applyPrerenderedBody(indexHtml, renderStaticRouteBody(publicRoutes[0]))
        ),
        // Served with a 404 status for unknown paths; the app renders the message.
        writeFile(
          path.join(outDir, "404.html"),
          indexHtml.replace(
            "</head>",
            `  <meta name="robots" content="noindex" />\n  </head>`
          )
        ),
      ]);

      await Promise.all(
        publicRoutes
          .filter((route) => route.path !== "/")
          .map(async (route) => {
            const routeHtml = applyPrerenderedBody(
              applyRouteHead(indexHtml, route),
              renderStaticRouteBody(route)
            );
            await writeFile(
              path.join(outDir, `${route.path.replace(/^\//, "")}.html`),
              routeHtml
            );
          })
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFoundationPlugin()],
  // `npm run dev:api` serves the quote API on this port.
  server: { proxy: { "/api": "http://localhost:8787" } },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
  },
});
