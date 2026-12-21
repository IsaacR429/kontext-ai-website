import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  EXPERTISE_CATALOGUE,
  resolveExpertiseSelection,
} from "../src/data/expertise.js";

import {
  getPagePath,
  SITE_PAGES,
} from "../src/data/navigation.js";

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    return value !== null && typeof value === "object"
      ? flatten(value, fullKey)
      : [[fullKey, value]];
  });
}

const pageKeys = [
  "title",
  "description",
  "indexLabel",
  "challengeLabel",
  "responseLabel",
  "outcomesLabel",
  "closingTitle",
  "closingDescription",
];

const detailKeys = [
  "headline",
  "challenge",
  "response",
  "outcomes.first",
  "outcomes.second",
  "outcomes.third",
];

const expectedIds = EXPERTISE_CATALOGUE.map(
  (capability) => capability.id,
);

assert.equal(expectedIds.length, 7);

const dictionaries = {};

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = i18n.getResourceBundle(
    language,
    "expertise",
  );

  dictionaries[language] = Object.fromEntries(
    flatten(dictionary),
  );

  const t = i18n.getFixedT(language, "expertise");

  assert.deepEqual(
    Object.keys(dictionary.details).sort(),
    [...expectedIds].sort(),
  );

  for (const key of pageKeys) {
    const fullKey = `page.${key}`;
    const value = dictionaries[language][fullKey];

    assert.equal(typeof value, "string", fullKey);
    assert.ok(value.trim().length > 0, fullKey);
    assert.equal(t(fullKey), value);
  }

  for (const capability of EXPERTISE_CATALOGUE) {
    for (const key of detailKeys) {
      const fullKey = `details.${capability.id}.${key}`;
      const value = dictionaries[language][fullKey];

      assert.equal(typeof value, "string", fullKey);
      assert.ok(value.trim().length > 0, fullKey);
      assert.equal(t(fullKey), value);
    }

    assert.ok(t(capability.titleKey).trim());
    assert.ok(t(capability.descriptionKey).trim());
  }

  assert.equal(
    getPagePath(language, "expertise"),
    `/${language}/expertise`,
  );

  assert.equal(
    getPagePath(language, "contact"),
    `/${language}/contact`,
  );
}

assert.deepEqual(
  Object.keys(dictionaries.fr).sort(),
  Object.keys(dictionaries.en).sort(),
);

console.log("Seven detailed expertise areas: PASS");
console.log("Existing canonical expertise identifiers reused: PASS");
console.log("Challenge, response and outcomes present: PASS");
console.log("Twenty-one expected business outcomes: PASS");
console.log("Bilingual expertise page content: PASS");

assert.equal(
  dictionaries.fr["page.outcomesLabel"],
  "Les r\u00e9sultats recherch\u00e9s",
);

assert.match(
  dictionaries.fr["details.modernization.headline"],
  /z\u00e9ro/u,
);

assert.match(
  dictionaries.fr["details.resilience.response"],
  /s\u00e9curit\u00e9/u,
);

assert.match(
  dictionaries.fr["details.data.headline"],
  /donn\u00e9es/u,
);

console.log("Critical French accents: PASS");

const pageSource = fs.readFileSync(
  "src/pages/expertise/ExpertisePage.jsx",
  "utf8",
);

const introSource = fs.readFileSync(
  "src/components/ui/PageIntro.jsx",
  "utf8",
);

const routerSource = fs.readFileSync(
  "src/app/router.jsx",
  "utf8",
);

assert.equal(
  [...introSource.matchAll(/<h1\b/g)].length,
  1,
);

assert.ok(pageSource.includes("<PageIntro"));
assert.ok(pageSource.includes("EXPERTISE_CATALOGUE.map"));
assert.ok(pageSource.includes("#expertise-${capability.id}"));
assert.ok(pageSource.includes("`expertise-${capability.id}`"));
assert.ok(pageSource.includes("?intent=listening"));

assert.ok(!/<main\b/.test(pageSource));

assert.match(
  routerSource,
  /expertise:\s*loadExpertisePage/,
);

assert.ok(
  routerSource.includes("PAGE_LOADERS[page.id]"),
);

assert.ok(
  routerSource.includes("<DevelopmentSection pageId={page.id} />"),
);

assert.equal(SITE_PAGES.length, 7);

console.log("Shared page introduction and H1 configured: PASS");
console.log("Stable expertise anchors configured: PASS");
console.log("Existing route registry preserved: PASS");
console.log("Dedicated expertise route configured: PASS");
console.log("Unimplemented page fallback preserved: PASS");
console.log("Localized contact CTA configured: PASS");

console.log(
  "Expertise translation keys per language:",
  Object.keys(dictionaries.fr).length,
);

console.log("\nAll expertise page tests: PASS");


const homepageSource = fs.readFileSync(
  "src/pages/home/sections/ExpertiseSection.jsx",
  "utf8",
);

assert.ok(homepageSource.includes("EXPERTISE_CATALOGUE.map"));
assert.ok(homepageSource.includes("#expertise-${capability.id}"));
assert.ok(!homepageSource.includes("min-h-[290px]"));

for (const language of SUPPORTED_LANGUAGES) {
  const bundle = i18n.getResourceBundle(language, "expertise");
  const t = i18n.getFixedT(language, "expertise");

  assert.deepEqual(
    Object.keys(bundle.homepage).sort(),
    [...expectedIds].sort(),
  );

  for (const id of expectedIds) {
    assert.ok(bundle.homepage[id].trim());
    assert.equal(t(`homepage.${id}`), bundle.homepage[id]);
  }

  assert.match(bundle.details.cybersecurity.response, /CIS Benchmarks/);
}

console.log("Compact bilingual expertise summaries: PASS");
console.log("Direct capability anchor navigation: PASS");
console.log("Documented cybersecurity offering: PASS");


assert.equal(resolveExpertiseSelection().id, "modernization");
assert.equal(resolveExpertiseSelection("").id, "modernization");
assert.equal(resolveExpertiseSelection("#unknown").id, "modernization");
assert.equal(resolveExpertiseSelection("#expertise-").id, "modernization");

for (const capability of EXPERTISE_CATALOGUE) {
  assert.strictEqual(
    resolveExpertiseSelection(`#expertise-${capability.id}`),
    capability,
  );
}

assert.ok(pageSource.includes("useLocation()"));
assert.ok(pageSource.includes("resolveExpertiseSelection(hash)"));
assert.ok(pageSource.includes("capability={selected}"));
assert.ok(pageSource.includes("aria-current="));
assert.ok(pageSource.includes('className="regional-pattern"'));

console.log("All seven URL-driven expertise selections: PASS");
console.log("Unknown hash fallback: PASS");
console.log("Canonical capability objects reused: PASS");
console.log("Accessible active navigation configured: PASS");
