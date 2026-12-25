import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
} from "node:fs";

import { join, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function replaceSingle(html, pattern, replacement) {
  const matches = html.match(pattern);

  if (!matches || matches.length !== 1) {
    throw new Error("Unexpected HTML metadata structure.");
  }

  return html.replace(pattern, () => replacement);
}

export async function generateSeo({
  directory,
  root = process.cwd(),
  siteUrl = "",
  indexing = "false",
}) {
  const output = resolve(directory);

  const metadata = await import(
    pathToFileURL(resolve(root, "src/seo/pageMetadata.js")).href
  );

  const publication = await import(
    pathToFileURL(resolve(root, "src/seo/publication.js")).href
  );

  const origin = publication.getPublicationOrigin(
    siteUrl,
    indexing,
  );

  const indexFile = join(output, "index.html");
  const template = readFileSync(indexFile, "utf8");

  if (
    template.includes('name="robots"') ||
    template.includes('rel="canonical"') ||
    template.includes("data-public-origin")
  ) {
    throw new Error("Expected a fresh Vite HTML template.");
  }

  const routes = {
    fr: metadata.getMetadataRoutes("fr"),
    en: metadata.getMetadataRoutes("en"),
  };

  const generated = [];
  const destinations = new Set();
  const sitemap = [];

  for (const language of ["fr", "en"]) {
    for (const route of routes[language]) {
      const entry = await metadata.loadPageMetadata(
        language,
        route.path,
      );

      if (!entry) {
        throw new Error("Missing metadata: " + route.path);
      }

      const paths = {
        fr: routes.fr.find(item => item.id === route.id)?.path,
        en: routes.en.find(item => item.id === route.id)?.path,
      };

      if (!paths.fr || !paths.en) {
        throw new Error("Missing localized route: " + route.id);
      }

      const links = publication.getPublicationLinks(
        origin,
        language,
        paths,
      );

      const title = escapeHtml(entry.title);
      const description = escapeHtml(entry.description);

      const tags = [
        '<meta name="description" content="' + description + '" />',
        '<meta name="robots" content="' +
          (origin ? "index,follow" : "noindex,follow") + '" />',
        '<meta property="og:type" content="website" />',
        '<meta property="og:site_name" content="KONTEXT AI" />',
        '<meta property="og:title" content="' + title + '" />',
        '<meta property="og:description" content="' + description + '" />',
        '<meta name="twitter:card" content="summary" />',
        '<meta name="twitter:title" content="' + title + '" />',
        '<meta name="twitter:description" content="' + description + '" />',
      ];

      for (const link of links) {
        tags.push(
          '<link rel="' + link.rel + '"' +
          (link.hreflang
            ? ' hreflang="' + link.hreflang + '"'
            : "") +
          ' href="' + escapeHtml(link.href) + '" />',
        );
      }

      if (origin) {
        const url = origin + route.path;

        tags.push(
          '<meta property="og:url" content="' +
          escapeHtml(url) + '" />',
        );

        sitemap.push(
          "  <url><loc>" + escapeHtml(url) + "</loc></url>",
        );
      }

      let html = replaceSingle(
        template,
        /<html\s+lang="fr"\s*>/g,
        '<html lang="' + language +
          '" data-public-origin="' + escapeHtml(origin) + '">',
      );

      html = replaceSingle(
        html,
        /<title>[^<]*<\/title>/g,
        "<title>" + title + "</title>",
      );

      html = replaceSingle(
        html,
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/g,
        tags.join("\n    "),
      );

      if (
        !route.path.startsWith("/" + language + "/") ||
        route.path.includes("..") ||
        route.path.includes("\\")
      ) {
        throw new Error("Invalid output path: " + route.path);
      }

      const destination = resolve(
        output,
        route.path.slice(1),
        "index.html",
      );

      if (
        !destination.startsWith(output + sep) ||
        destinations.has(destination) ||
        existsSync(destination)
      ) {
        throw new Error("Output collision: " + destination);
      }

      destinations.add(destination);

      generated.push({
        destination,
        html,
        path: route.path,
      });
    }
  }

  const robotsPath = join(output, "robots.txt");
  const sitemapPath = join(output, "sitemap.xml");

  if (existsSync(robotsPath) || existsSync(sitemapPath)) {
    throw new Error("Existing SEO output detected.");
  }

  for (const item of generated) {
    mkdirSync(resolve(item.destination, ".."), {
      recursive: true,
    });

    writeFileSync(item.destination, item.html, "utf8");
  }

  const fallback = template
    .replace(
      '<html lang="fr">',
      '<html lang="fr" data-public-origin="' +
        escapeHtml(origin) + '">',
    )
    .replace(
      "</head>",
      '<meta name="robots" content="noindex,follow" />\n  </head>',
    );

  writeFileSync(indexFile, fallback, "utf8");

  const robots = [
    "User-agent: *",
    "Allow: /",
  ];

  if (origin) {
    robots.push("Sitemap: " + origin + "/sitemap.xml");

    writeFileSync(
      sitemapPath,
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemap,
        "</urlset>",
        "",
      ].join("\n"),
      "utf8",
    );
  }

  writeFileSync(robotsPath, robots.join("\n") + "\n", "utf8");

  console.log("Static SEO pages:", generated.length);
  console.log("Public indexing:", origin ? "ENABLED" : "DISABLED");

  return {
    count: generated.length,
    origin,
    paths: generated.map(item => item.path),
  };
}

export function seoBuildPlugin() {
  let config;

  return {
    name: "kontext-static-seo",
    apply: "build",

    configResolved(resolved) {
      config = resolved;
    },

    writeBundle: {
      order: "post",
      sequential: true,

      async handler(options) {
        if (!options.dir || config.build.ssr) {
          return;
        }

        await generateSeo({
          directory: options.dir,
          root: config.root,
          siteUrl: config.env.VITE_SITE_URL ?? "",
          indexing: config.env.VITE_ALLOW_INDEXING ?? "false",
        });
      },
    },
  };
}

export function seoPreviewPlugin() {
  return {
    name: "kontext-static-seo-preview",

    configurePreviewServer(server) {
      const output = resolve(
        server.config.root,
        server.config.build.outDir,
      );

      server.middlewares.use((request, response, next) => {
        if (
          !request.url ||
          !["GET", "HEAD"].includes(request.method)
        ) {
          return next();
        }

        const url = new URL(request.url, "http://127.0.0.1");

        if (
          !/^\/(fr|en)(\/[a-z0-9-]+)*\/?$/.test(url.pathname)
        ) {
          return next();
        }

        const pathname = url.pathname.endsWith("/")
          ? url.pathname
          : url.pathname + "/";

        const file = join(
          output,
          pathname.slice(1),
          "index.html",
        );

        if (existsSync(file)) {
          request.url = pathname + "index.html" + url.search;
        }

        return next();
      });
    },
  };
}
