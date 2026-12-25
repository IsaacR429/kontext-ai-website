import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  getMetadataRoutes,
  resolveMetadataId,
  loadPageMetadata,
} from "../src/seo/pageMetadata.js";

import fr from "../src/seo/metadata.fr.js";
import en from "../src/seo/metadata.en.js";

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

for (const [language, dictionary] of Object.entries({ fr, en })) {
  const routes = getMetadataRoutes(language);

  assert.equal(routes.length, 9);

  assert.deepEqual(
    routes.map(route => route.id).sort(),
    Object.keys(dictionary).sort(),
  );

  const titles = new Set();
  const descriptions = new Set();
  const paths = new Set();

  for (const route of routes) {
    const metadata = await loadPageMetadata(language, route.path);

    assert.ok(metadata);
    assert.deepEqual(metadata, dictionary[route.id]);

    assert.equal(
      resolveMetadataId(language, route.path),
      route.id,
    );

    const withoutSlash = route.path.endsWith("/")
      ? route.path.slice(0, -1)
      : route.path;

    assert.equal(
      resolveMetadataId(language, withoutSlash),
      route.id,
    );

    assert.equal(
      resolveMetadataId(language, withoutSlash + "/"),
      route.id,
    );

    assert.ok(metadata.title.includes("KONTEXT AI"));
    assert.ok(metadata.title.length >= 20);
    assert.ok(metadata.title.length <= 75);

    assert.ok(metadata.description.length >= 100);
    assert.ok(metadata.description.length <= 175);

    titles.add(metadata.title);
    descriptions.add(metadata.description);
    paths.add(route.path);
  }

  assert.equal(titles.size, routes.length);
  assert.equal(descriptions.size, routes.length);
  assert.equal(paths.size, routes.length);

  assert.equal(
    await loadPageMetadata(language, "/" + language + "/unknown-route"),
    null,
  );

  const otherLanguage = language === "fr" ? "en" : "fr";

  assert.equal(
    resolveMetadataId(language, "/" + otherLanguage + "/contact"),
    null,
  );
}

assert.equal(await loadPageMetadata("de", "/de/"), null);

assert.ok(fr.kontextai.description.includes("en préparation"));
assert.ok(en.kontextai.description.includes("under development"));

assert.ok(fr.govknowledge.title.includes("GovKnowledge"));
assert.ok(en.govknowledge.title.includes("GovKnowledge"));

const layout = readFileSync(
  "src/components/layout/LanguageLayout.jsx",
  "utf8",
);

const source = readFileSync("src/seo/pageMetadata.js", "utf8");

assert.ok(layout.includes("useLocation"));
assert.ok(layout.includes("loadPageMetadata(language, pathname)"));
assert.ok(layout.includes("active = false"));
assert.ok(layout.includes("metadata ?? fallback"));

assert.ok(source.includes('import("./metadata.fr.js")'));
assert.ok(source.includes('import("./metadata.en.js")'));

for (const key of [
  "og:title",
  "og:description",
  "og:site_name",
  "og:type",
  "twitter:card",
  "twitter:title",
  "twitter:description",
]) {
  assert.ok(source.includes(key));
}

assert.ok(!source.includes("innerHTML"));

console.log("18 localized metadata routes: PASS");
console.log("Unique titles and descriptions: PASS");
console.log("Trailing slash handling: PASS");
console.log("Unknown route handling: PASS");
console.log("Lazy metadata dictionaries: PASS");
console.log("Product positioning: PASS");
console.log("Social metadata source checks: PASS");
