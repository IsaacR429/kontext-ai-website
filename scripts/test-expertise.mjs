import assert from "node:assert/strict";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  EXPERTISE_CATALOGUE,
  getExpertise,
} from "../src/data/expertise.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

const expectedIds = [
  "modernization",
  "data",
  "digitization",
  "automation",
  "digitalFinance",
  "resilience",
  "cybersecurity",
];

assert.deepEqual(
  EXPERTISE_CATALOGUE.map(
    (capability) => capability.id,
  ),
  expectedIds,
);

assert.equal(EXPERTISE_CATALOGUE.length, 7);

assert.equal(
  new Set(
    EXPERTISE_CATALOGUE.map(
      (capability) => capability.number,
    ),
  ).size,
  7,
);

console.log("Seven unique expertise capabilities: PASS");

for (const capability of EXPERTISE_CATALOGUE) {
  assert.equal(
    getExpertise(capability.id),
    capability,
  );

  assert.ok(Object.isFrozen(capability));
}

assert.throws(() => getExpertise("unknown"));

console.log("Canonical capability registry: PASS");

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(
    ([key, value]) => {
      const path = prefix
        ? `${prefix}.${key}`
        : key;

      return value !== null &&
        typeof value === "object"
        ? flatten(value, path)
        : [[path, value]];
    },
  );
}

const fr = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("fr", "expertise"),
  ),
);

const en = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("en", "expertise"),
  ),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

console.log("Expertise dictionary parity: PASS");

const requiredKeys = [
  "overview.eyebrow",
  "overview.title",
  "overview.description",
  "overview.closing",
  ...EXPERTISE_CATALOGUE.flatMap(
    (capability) => [
      capability.titleKey,
      capability.descriptionKey,
    ],
  ),
];

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = language === "fr"
    ? fr
    : en;

  const t = i18n.getFixedT(
    language,
    "expertise",
  );

  for (const key of requiredKeys) {
    assert.ok(
      Object.hasOwn(dictionary, key),
      `${language}:${key}`,
    );
  }

  for (const [key, value] of Object.entries(dictionary)) {
    assert.equal(typeof value, "string");
    assert.ok(value.trim().length > 0);
    assert.equal(t(key), value);
  }

  assert.equal(
    getPagePath(language, "expertise"),
    `/${language}/expertise`,
  );
}

console.log("All expertise translations resolved: PASS");
console.log("Localized expertise CTA paths: PASS");
console.log(
  "Expertise keys per language:",
  Object.keys(fr).length,
);

console.log("\nAll expertise foundation tests: PASS");
