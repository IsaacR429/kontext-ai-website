import assert from "node:assert/strict";

import i18n, {
  i18nReady,
} from "../src/i18n/index.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;

    return value !== null && typeof value === "object"
      ? flatten(value, path)
      : [[path, value]];
  });
}

const fr = Object.fromEntries(
  flatten(i18n.getResourceBundle("fr", "home"))
);

const en = Object.fromEntries(
  flatten(i18n.getResourceBundle("en", "home"))
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

console.log("Homepage dictionary parity: PASS");

const required = [
  "hero.headlinePrimary",
  "hero.headlineSecondary",
  "hero.description",
  "hero.statementPrimary",
  "hero.statementSecondary",
  "hero.statementDescription",
];

for (const key of required) {
  assert.ok(Object.hasOwn(fr, key));
  assert.ok(Object.hasOwn(en, key));
}

for (const [language, dictionary] of [
  ["fr", fr],
  ["en", en],
]) {
  const t = i18n.getFixedT(language, "home");

  for (const [key, value] of Object.entries(dictionary)) {
    assert.equal(typeof value, "string");
    assert.ok(value.trim().length > 0);
    assert.equal(t(key), value);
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

console.log("Homepage content resolution: PASS");
console.log("Homepage CTA destinations: PASS");
console.log("Homepage keys per language:", Object.keys(fr).length);

assert.equal(
  i18n.getFixedT("en", "home")("hero.headlinePrimary"),
  "Artificial intelligence",
);

assert.equal(
  i18n.getFixedT("fr", "home")("hero.headlinePrimary"),
  "L\u2019intelligence artificielle",
);

console.log("Bilingual headline verification: PASS");

console.log("\nAll homepage foundation tests: PASS");