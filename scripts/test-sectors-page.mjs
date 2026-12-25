import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  SECTOR_CATALOGUE,
  getSector,
  resolveSectorSelection,
} from "../src/data/sectors.js";

import {
  getExpertise,
} from "../src/data/expertise.js";

import {
  PRODUCT_CATALOGUE,
} from "../src/data/products.js";

import {
  getPagePath,
  SITE_PAGES,
} from "../src/data/navigation.js";

await i18nReady;

const pageKeys = [
  "title",
  "description",
  "indexLabel",
  "challengeLabel",
  "responseLabel",
  "outcomesLabel",
  "expertiseLabel",
  "productsLabel",
  "closingTitle",
  "closingDescription",
];

const detailKeys = [
  "example",
  "start",
  "headline",
  "challenge",
  "response",
  "outcomes.first",
  "outcomes.second",
  "outcomes.third",
];

const sectorIds = SECTOR_CATALOGUE.map(
  (sector) => sector.id,
);

assert.equal(sectorIds.length, 5);
assert.equal(new Set(sectorIds).size, 5);

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    return value !== null && typeof value === "object"
      ? flatten(value, fullKey)
      : [[fullKey, value]];
  });
}

let expertiseRelationships = 0;
let productRelationships = 0;

for (const sector of SECTOR_CATALOGUE) {
  assert.equal(getSector(sector.id), sector);

  for (const id of sector.expertiseIds) {
    assert.equal(getExpertise(id).id, id);
    expertiseRelationships += 1;
  }

  const relatedProducts = PRODUCT_CATALOGUE.filter(
    (product) => product.sectorIds.includes(sector.id),
  );

  productRelationships += relatedProducts.length;
}

assert.equal(expertiseRelationships, 28);
assert.equal(productRelationships, 8);

console.log("Five canonical sectors reused: PASS");
console.log("Sector-to-expertise relationships:", expertiseRelationships);
console.log("Derived sector-to-product relationships:", productRelationships);

const dictionaries = {};

for (const language of SUPPORTED_LANGUAGES) {
  const bundle = i18n.getResourceBundle(language, "sectors");
  const t = i18n.getFixedT(language, "sectors");

  dictionaries[language] = Object.fromEntries(flatten(bundle));

  assert.deepEqual(
    Object.keys(bundle.details).sort(),
    [...sectorIds].sort(),
  );

  assert.equal(
    Object.keys(bundle.page).length,
    pageKeys.length,
  );

  for (const key of pageKeys) {
    const fullKey = `page.${key}`;
    const value = dictionaries[language][fullKey];

    assert.equal(typeof value, "string", fullKey);
    assert.ok(value.trim().length > 0);
    assert.equal(t(fullKey), value);
  }

  for (const sector of SECTOR_CATALOGUE) {
    assert.notEqual(t(sector.titleKey), sector.titleKey);

    for (const key of detailKeys) {
      const fullKey = `details.${sector.id}.${key}`;
      const value = dictionaries[language][fullKey];

      assert.equal(typeof value, "string", fullKey);
      assert.ok(value.trim().length > 0);
      assert.equal(t(fullKey), value);
    }

    for (const id of sector.expertiseIds) {
      const capability = getExpertise(id);
      const expertiseT = i18n.getFixedT(language, "expertise");

      assert.notEqual(
        expertiseT(capability.titleKey),
        capability.titleKey,
      );
    }
  }

  assert.equal(
    getPagePath(language, "sectors"),
    `/${language}/sectors`,
  );

  assert.equal(
    getPagePath(language, "expertise"),
    `/${language}/expertise`,
  );

  assert.equal(
    getPagePath(language, "home"),
    `/${language}/`,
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

assert.equal(Object.keys(dictionaries.fr).length, 92);

console.log("Five detailed institutional presentations: PASS");
console.log("Fifteen expected institutional outcomes: PASS");
console.log("Sector dictionary parity and resolution: PASS");
console.log("Cross-namespace expertise translations: PASS");

assert.match(
  dictionaries.fr["page.title"],
  /adapt\u00e9es/u,
);

assert.match(
  dictionaries.fr["details.publicAdministration.response"],
  /num\u00e9rique|num\u00e9risation|modernisation/u,
);

assert.match(
  dictionaries.fr["details.insurance.outcomes.third"],
  /tra\u00e7abilit\u00e9/u,
);

assert.match(
  dictionaries.fr["details.banking.challenge"],
  /r\u00e9glementaires/u,
);

console.log("Critical French accents: PASS");

const pageSource = fs.readFileSync(
  "src/pages/sectors/SectorsPage.jsx",
  "utf8",
);

const routerSource = fs.readFileSync(
  "src/app/router.jsx",
  "utf8",
);

const expertisePage = fs.readFileSync(
  "src/pages/expertise/ExpertisePage.jsx",
  "utf8",
);

assert.ok(pageSource.includes("<PageIntro"));
assert.ok(pageSource.includes("SECTOR_CATALOGUE.map"));
assert.ok(pageSource.includes("getExpertise(expertiseId)"));
assert.ok(pageSource.includes("PRODUCT_CATALOGUE.filter"));

assert.ok(
  pageSource.includes("#sector-${sector.id}"),
);

assert.ok(
  pageSource.includes("`sector-${sector.id}`"),
);

assert.ok(
  pageSource.includes("#expertise-${capability.id}"),
);

assert.ok(
  expertisePage.includes("`expertise-${capability.id}`"),
);

assert.ok(
  pageSource.includes("product.sectorIds.includes(sector.id)"),
);

assert.ok(
  pageSource.includes("getProductPath(language, product.id)"),
);

assert.ok(
  !pageSource.includes("`#${product.id}`"),
);

const productSections = {
  govknowledge:
    "src/pages/home/sections/GovKnowledgeSection.jsx",
  kontextai:
    "src/pages/home/sections/KontextAISection.jsx",
};

for (const product of PRODUCT_CATALOGUE) {
  const file = productSections[product.id];

  assert.ok(file, product.id);

  const source = fs.readFileSync(file, "utf8");

  assert.ok(
    source.includes(`id="${product.id}"`),
    `Missing homepage product destination: ${product.id}`,
  );
}

assert.ok(pageSource.includes("?intent=listening"));
assert.ok(!/<main\b/.test(pageSource));

assert.match(routerSource, /sectors:\s*loadSectorsPage/);
assert.match(routerSource, /expertise:\s*loadExpertisePage/);

assert.equal(SITE_PAGES.length, 7);

console.log("Existing expertise anchor destinations: PASS");
console.log("Direct product links and legacy homepage anchors: PASS");
console.log("Stable sector anchors configured: PASS");
console.log("Dedicated sector route configured: PASS");
console.log("Existing expertise route preserved: PASS");
console.log("Localized engagement CTA configured: PASS");
console.log("Sector translation keys per language:", Object.keys(dictionaries.fr).length);

console.log("\nAll sectors page tests: PASS");


for (const sector of SECTOR_CATALOGUE) {
  assert.ok(sector.expertiseIds.includes("cybersecurity"));
}

console.log("Cybersecurity represented across all five sectors: PASS");


assert.strictEqual(resolveSectorSelection(), SECTOR_CATALOGUE[0]);
assert.strictEqual(resolveSectorSelection(""), SECTOR_CATALOGUE[0]);
assert.strictEqual(resolveSectorSelection("#unknown"), SECTOR_CATALOGUE[0]);
assert.strictEqual(resolveSectorSelection("#sector-"), SECTOR_CATALOGUE[0]);

for (const sector of SECTOR_CATALOGUE) {
  assert.strictEqual(
    resolveSectorSelection(`#sector-${sector.id}`),
    sector,
  );
}

assert.ok(pageSource.includes("resolveSectorSelection(hash)"));
assert.ok(pageSource.includes("sector={selected}"));
assert.ok(pageSource.includes("aria-current="));
assert.ok(pageSource.includes("sector.imageName"));
assert.ok(pageSource.includes('mediaId="sectors"'));
assert.ok(pageSource.includes("<RelatedOfferings"));

console.log("Five URL-driven industry selections: PASS");
console.log("Unknown hash fallback: PASS");
console.log("Canonical sector objects reused: PASS");
console.log("Existing photographic assets reused: PASS");
console.log("Contextual offering relationships preserved: PASS");
