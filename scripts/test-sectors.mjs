import assert from "node:assert/strict";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  SECTOR_CATALOGUE,
  getSector,
} from "../src/data/sectors.js";

import {
  EXPERTISE_CATALOGUE,
  getExpertise,
} from "../src/data/expertise.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

const expectedIds = [
  "publicAdministration",
  "banking",
  "insurance",
  "telecommunications",
  "enterprises",
];

assert.deepEqual(
  SECTOR_CATALOGUE.map((sector) => sector.id),
  expectedIds,
);

assert.equal(SECTOR_CATALOGUE.length, 5);

assert.equal(
  new Set(
    SECTOR_CATALOGUE.map((sector) => sector.number),
  ).size,
  5,
);

console.log("Five unique sectors: PASS");

assert.equal(
  new Set(
    SECTOR_CATALOGUE.map((sector) => sector.imageName),
  ).size,
  5,
);

for (const sector of SECTOR_CATALOGUE) {
  assert.equal(getSector(sector.id), sector);
  assert.ok(Object.isFrozen(sector));
  assert.ok(Object.isFrozen(sector.expertiseIds));
  assert.match(sector.imageName, /^[a-z-]+\.webp$/);
}

assert.throws(() => getSector("unknown"));

console.log("Canonical sector registry: PASS");
console.log("Unique sector media slots: PASS");

const validExpertiseIds = new Set(
  EXPERTISE_CATALOGUE.map((capability) => capability.id),
);

const referencedExpertiseIds = new Set();

let relationshipCount = 0;

for (const sector of SECTOR_CATALOGUE) {
  assert.ok(sector.expertiseIds.length > 0);

  assert.equal(
    new Set(sector.expertiseIds).size,
    sector.expertiseIds.length,
  );

  for (const expertiseId of sector.expertiseIds) {
    assert.ok(
      validExpertiseIds.has(expertiseId),
      `${sector.id}: invalid expertise ${expertiseId}`,
    );

    assert.equal(
      getExpertise(expertiseId).id,
      expertiseId,
    );

    referencedExpertiseIds.add(expertiseId);
    relationshipCount += 1;
  }
}

assert.deepEqual(
  [...referencedExpertiseIds].sort(),
  [...validExpertiseIds].sort(),
);

console.log("Sector-to-expertise references: PASS");
console.log("All seven expertise areas represented: PASS");
console.log("Sector-to-expertise relationships:", relationshipCount);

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
  flatten(i18n.getResourceBundle("fr", "sectors")),
);

const en = Object.fromEntries(
  flatten(i18n.getResourceBundle("en", "sectors")),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

console.log("Sector dictionary parity: PASS");

const requiredKeys = [
  "overview.eyebrow",
  "overview.title",
  "overview.description",
  "overview.cta",
  ...SECTOR_CATALOGUE.flatMap(
    (sector) => [
      sector.titleKey,
      sector.descriptionKey,
    ],
  ),
];

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = language === "fr" ? fr : en;
  const t = i18n.getFixedT(language, "sectors");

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
    getPagePath(language, "sectors"),
    `/${language}/sectors`,
  );
}

console.log("All sector translations resolved: PASS");
console.log("Localized sector CTA paths: PASS");
console.log("Sector keys per language:", Object.keys(fr).length);

console.log("\nAll sector foundation tests: PASS");
