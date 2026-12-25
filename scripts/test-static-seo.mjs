import assert from "node:assert/strict";

import {
  mkdtempSync,
  rmSync,
  copyFileSync,
  readFileSync,
  existsSync,
} from "node:fs";

import { tmpdir } from "node:os";
import { join } from "node:path";

import { generateSeo } from "./seo-build.mjs";

import {
  getPublicationOrigin,
  getPublicationLinks,
} from "../src/seo/publication.js";

import {
  getMetadataRoutes,
} from "../src/seo/pageMetadata.js";

const read = file => readFileSync(file, "utf8");

assert.equal(getPublicationOrigin("", "false"), "");
assert.equal(getPublicationOrigin("https://example.org", "false"), "");

assert.equal(
  getPublicationOrigin("https://example.org/", "true"),
  "https://example.org",
);

for (const invalid of [
  "",
  "http://example.org",
  "https://localhost",
  "https://example.invalid",
  "https://example.org/path",
  "https://example.org/?test=1",
  "https://example.org/#fragment",
  "https://user:password@example.org",
]) {
  assert.throws(() => getPublicationOrigin(invalid, "true"));
}

assert.deepEqual(getPublicationLinks("", "fr", null), []);

for (const enabled of [false, true]) {
  const directory = mkdtempSync(join(tmpdir(), "kontext-seo-test-"));

  try {
    copyFileSync("index.html", join(directory, "index.html"));

    const result = await generateSeo({
      directory,
      siteUrl: enabled ? "https://example.org" : "",
      indexing: enabled ? "true" : "false",
    });

    assert.equal(result.count, 18);
    assert.equal(new Set(result.paths).size, 18);

    for (const language of ["fr", "en"]) {
      const routes = getMetadataRoutes(language);

      for (const route of routes) {
        const html = read(
          join(directory, route.path.slice(1), "index.html"),
        );

        assert.ok(html.includes('<html lang="' + language + '"'));
        assert.ok(html.includes('property="og:title"'));
        assert.ok(html.includes('property="og:description"'));
        assert.ok(html.includes('name="twitter:title"'));
        assert.ok(html.includes('name="twitter:description"'));

        assert.equal(html.split("<title>").length - 1, 1);

        assert.equal(
          html.split('name="description"').length - 1,
          1,
        );

        assert.equal(
          html.split('name="robots"').length - 1,
          1,
        );

        if (enabled) {
          assert.ok(html.includes('content="index,follow"'));

          assert.ok(
            html.includes(
              'rel="canonical" href="https://example.org' +
              route.path + '"',
            ),
          );

          assert.equal(
            html.split('rel="canonical"').length - 1,
            1,
          );

          assert.equal(
            html.split('rel="alternate"').length - 1,
            3,
          );

          for (const alternate of ["fr", "en", "x-default"]) {
            const targetLanguage = alternate === "x-default"
              ? "fr"
              : alternate;

            const target = getMetadataRoutes(targetLanguage)
              .find(item => item.id === route.id);

            assert.ok(
              html.includes(
                'hreflang="' + alternate +
                '" href="https://example.org' +
                target.path + '"',
              ),
            );
          }

          assert.ok(html.includes('property="og:url"'));
        } else {
          assert.ok(html.includes('content="noindex,follow"'));
          assert.ok(!html.includes('rel="canonical"'));
          assert.ok(!html.includes('hreflang='));
          assert.ok(!html.includes("example.org"));
        }
      }
    }

    const robots = read(join(directory, "robots.txt"));
    const sitemap = join(directory, "sitemap.xml");

    assert.ok(robots.includes("User-agent: *"));
    assert.equal(existsSync(sitemap), enabled);

    if (enabled) {
      const xml = read(sitemap);

      assert.equal(xml.split("<loc>").length - 1, 18);

      for (const route of result.paths) {
        assert.ok(
          xml.includes("<loc>https://example.org" + route + "</loc>"),
        );
      }

      assert.ok(robots.includes("https://example.org/sitemap.xml"));
    }

    assert.ok(
      read(join(directory, "index.html"))
        .includes('content="noindex,follow"'),
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

console.log("Static HTML metadata: PASS");
console.log("18 localized routes: PASS");
console.log("18 simulated public canonical URLs: PASS");
console.log("Reciprocal hreflang links: PASS");
console.log("French x-default: PASS");
console.log("Sitemap simulation: PASS");
console.log("Default preview indexing protection: PASS");
