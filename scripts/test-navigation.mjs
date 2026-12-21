import assert from "node:assert/strict";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  SITE_PAGES,
  PRIMARY_NAVIGATION,
  getSitePage,
  getPagePath,
} from "../src/data/navigation.js";

import {
  getLanguageSwitchTarget,
} from "../src/i18n/routing.js";

const expectedIds = [
  "home",
  "expertise",
  "sectors",
  "products",
  "approach",
  "about",
  "contact",
];

assert.deepEqual(
  SITE_PAGES.map((page) => page.id),
  expectedIds
);

assert.equal(SITE_PAGES.length, 7);

assert.equal(
  new Set(SITE_PAGES.map((page) => page.path)).size,
  SITE_PAGES.length
);

console.log("Seven unique registered pages: PASS");

assert.equal(PRIMARY_NAVIGATION.length, 6);

assert.equal(
  getSitePage("contact").placement,
  "cta"
);

assert.ok(
  PRIMARY_NAVIGATION.every(
    (page) => page.id !== "contact"
  )
);

console.log("Primary navigation and CTA separation: PASS");

assert.ok(
  !SITE_PAGES.some(
    (page) => page.id === "northframe"
  )
);

console.log("Northframe exclusion: PASS");

await i18nReady;

for (const language of SUPPORTED_LANGUAGES) {
  for (const page of SITE_PAGES) {
    assert.ok(
      i18n.getResource(
        language,
        "common",
        page.labelKey
      )
    );

    assert.equal(
      getPagePath(language, page.id),
      `/${language}/${page.path}`
    );
  }
}

console.log("All bilingual navigation labels: PASS");
console.log("All 14 localized page paths: PASS");

for (const page of SITE_PAGES) {
  const frenchPath = getPagePath("fr", page.id);
  const englishPath = getPagePath("en", page.id);

  assert.equal(
    getLanguageSwitchTarget(
      { pathname: frenchPath },
      "en"
    ).pathname,
    englishPath
  );

  assert.equal(
    getLanguageSwitchTarget(
      { pathname: englishPath },
      "fr"
    ).pathname,
    frenchPath
  );
}

console.log("Language switching across every page: PASS");

assert.throws(() => getPagePath("es", "home"));
assert.throws(() => getPagePath("fr", "unknown"));

console.log("Invalid navigation input rejection: PASS");

console.log("\nAll navigation registry tests: PASS");