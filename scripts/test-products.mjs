import assert from "node:assert/strict";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  PRODUCT_CATALOGUE,
  getProduct,
} from "../src/data/products.js";

import {
  getExpertise,
} from "../src/data/expertise.js";

import {
  getSector,
} from "../src/data/sectors.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

const product = getProduct("govknowledge");

assert.equal(product.name, "GovKnowledge");
assert.equal(product.featured, true);

assert.equal(
  PRODUCT_CATALOGUE.filter(
    (entry) => entry.featured,
  ).length,
  1,
);

assert.equal(
  new Set(
    PRODUCT_CATALOGUE.map((entry) => entry.id),
  ).size,
  PRODUCT_CATALOGUE.length,
);

assert.equal(
  new Set(
    PRODUCT_CATALOGUE.map((entry) => entry.slug),
  ).size,
  PRODUCT_CATALOGUE.length,
);

assert.equal(
  new Set(
    PRODUCT_CATALOGUE.map((entry) => entry.imageName),
  ).size,
  PRODUCT_CATALOGUE.length,
);

assert.throws(() => getProduct("unknown"));

assert.ok(
  !PRODUCT_CATALOGUE.some(
    (entry) => entry.id === "northframe",
  ),
);

console.log("Canonical product registry: PASS");
console.log("GovKnowledge flagship positioning: PASS");
console.log("Northframe exclusion: PASS");

let expertiseRelationshipCount = 0;
let sectorRelationshipCount = 0;

for (const entry of PRODUCT_CATALOGUE) {
  assert.ok(Object.isFrozen(entry));
  assert.ok(Object.isFrozen(entry.expertiseIds));
  assert.ok(Object.isFrozen(entry.sectorIds));
  assert.ok(Object.isFrozen(entry.benefitIds));

  assert.match(entry.imageName, /^[a-z-]+\.webp$/);

  for (const ids of [
    entry.expertiseIds,
    entry.sectorIds,
    entry.benefitIds,
  ]) {
    assert.ok(ids.length > 0);
    assert.equal(new Set(ids).size, ids.length);
  }

  for (const id of entry.expertiseIds) {
    assert.equal(getExpertise(id).id, id);
    expertiseRelationshipCount += 1;
  }

  for (const id of entry.sectorIds) {
    assert.equal(getSector(id).id, id);
    sectorRelationshipCount += 1;
  }
}

console.log("Product-to-expertise references: PASS");
console.log("Product-to-sector references: PASS");

console.log(
  "Product-to-expertise relationships:",
  expertiseRelationshipCount,
);

console.log(
  "Product-to-sector relationships:",
  sectorRelationshipCount,
);

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(
    ([key, value]) => {
      const path = prefix ? `${prefix}.${key}` : key;

      return value !== null &&
        typeof value === "object"
        ? flatten(value, path)
        : [[path, value]];
    },
  );
}

const fr = Object.fromEntries(
  flatten(i18n.getResourceBundle("fr", "products")),
);

const en = Object.fromEntries(
  flatten(i18n.getResourceBundle("en", "products")),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

console.log("Product dictionary parity: PASS");

const requiredKeys = [
  "govknowledge.eyebrow",
  "govknowledge.headline",
  "govknowledge.description",
  "govknowledge.visual.title",
  "govknowledge.visual.steps.documents",
  "govknowledge.visual.steps.questions",
  "govknowledge.visual.steps.answers",
  "govknowledge.visual.imageAlt",
  "govknowledge.cta",
  ...product.benefitIds.flatMap((id) => [
    `govknowledge.benefits.${id}.title`,
    `govknowledge.benefits.${id}.description`,
  ]),
];

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = language === "fr" ? fr : en;
  const t = i18n.getFixedT(language, "products");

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
    getPagePath(language, "products"),
    `/${language}/products`,
  );

  assert.equal(
    getPagePath(language, "contact"),
    `/${language}/contact`,
  );

  const common = i18n.getFixedT(language, "common");

  assert.notEqual(
    common("actions.requestDemo"),
    "actions.requestDemo",
  );
}

console.log("All product translations resolved: PASS");
console.log("Localized product and contact paths: PASS");
console.log("Product keys per language:", Object.keys(fr).length);

console.log("\nAll product foundation tests: PASS");