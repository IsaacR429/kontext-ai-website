import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  DELIVERY_PRINCIPLES,
  getDeliveryPrinciple,
} from "../src/data/approach.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

const expectedIds = [
  "internationalExpertise",
  "localAdaptability",
  "skillsTransfer",
  "technologicalAutonomy",
];

assert.deepEqual(
  DELIVERY_PRINCIPLES.map((entry) => entry.id),
  expectedIds,
);

assert.ok(Object.isFrozen(DELIVERY_PRINCIPLES));

assert.equal(
  new Set(
    DELIVERY_PRINCIPLES.map((entry) => entry.number),
  ).size,
  4,
);

for (const entry of DELIVERY_PRINCIPLES) {
  assert.equal(
    getDeliveryPrinciple(entry.id),
    entry,
  );

  assert.ok(Object.isFrozen(entry));
}

assert.throws(
  () => getDeliveryPrinciple("unknown"),
);

console.log("Four canonical delivery principles: PASS");

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(
    ([key, value]) => {
      const fullKey = prefix
        ? `${prefix}.${key}`
        : key;

      return value !== null &&
        typeof value === "object"
        ? flatten(value, fullKey)
        : [[fullKey, value]];
    },
  );
}

const fr = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("fr", "approach"),
  ),
);

const en = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("en", "approach"),
  ),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

const foundationKeys = Object.keys(fr).filter(
  (key) =>
    key.startsWith("commitment.") ||
    key.startsWith("principles."),
);

assert.equal(foundationKeys.length, 14);

console.log("Approach dictionary parity: PASS");

const requiredKeys = [
  "commitment.eyebrow",
  "commitment.title",
  "commitment.description",
  "commitment.cta",
  "commitment.imageAlt",
  "commitment.statement",
  ...DELIVERY_PRINCIPLES.flatMap(
    (principle) => [
      principle.titleKey,
      principle.descriptionKey,
    ],
  ),
];

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = language === "fr" ? fr : en;

  const t = i18n.getFixedT(
    language,
    "approach",
  );

  for (const key of requiredKeys) {
    assert.ok(
      Object.hasOwn(dictionary, key),
      `${language}:${key}`,
    );

    assert.equal(
      typeof dictionary[key],
      "string",
    );

    assert.ok(dictionary[key].trim().length > 0);

    assert.equal(t(key), dictionary[key]);
  }

  assert.equal(
    getPagePath(language, "approach"),
    `/${language}/approach`,
  );
}

console.log("Bilingual approach content resolved: PASS");
console.log("Localized approach CTA paths: PASS");

assert.match(
  fr["commitment.description"],
  /num\u00e9rique/u,
);

assert.equal(
  fr["principles.skillsTransfer.title"],
  "Former vos équipes",
);

assert.match(
  fr["principles.technologicalAutonomy.description"],
  /ma\u00eetrise/u,
);

assert.match(
  fr["principles.localAdaptability.description"],
  /r\u00e9glementaires/u,
);

console.log("Critical French accents: PASS");

const homePageSource = fs.readFileSync(
  "src/pages/home/HomePage.jsx",
  "utf8",
);

const productPosition = homePageSource.indexOf(
  "<KontextAISection />",
);

const commitmentPosition = homePageSource.indexOf(
  "<CommitmentSection />",
);

assert.ok(productPosition >= 0);

assert.ok(
  commitmentPosition > productPosition,
);

console.log("Homepage commitment placement: PASS");

const sectionSource = fs.readFileSync(
  "src/pages/home/sections/CommitmentSection.jsx",
  "utf8",
);

assert.ok(
  sectionSource.includes(
    "local-collaboration.webp",
  ),
);

console.log("Optional collaboration media slot: PASS");
console.log("Approach keys per language:", Object.keys(fr).length);

console.log("\nAll approach foundation tests: PASS");


for (const language of SUPPORTED_LANGUAGES) {
  const content = i18n.getResourceBundle(language, "approach");

  const publicContent = [
    content.commitment.title,
    content.commitment.description,
    ...Object.values(content.principles).flatMap(
      item => [item.title, item.description]
    ),
  ].join(" ");

  assert.doesNotMatch(
    publicContent,
    /Balance Management|international expertise|expertise internationale/i
  );

  assert.equal(Object.keys(content.principles).length, 4);

  assert.match(
    content.principles.localAdaptability.description,
    /r\u00e9glementaires|regulatory/i
  );

  assert.match(
    content.principles.technologicalAutonomy.title,
    /donn\u00e9es|data/i
  );
}

console.log("Independent company commitments: PASS");
console.log("Regulatory readiness positioning: PASS");
console.log("Data control positioning: PASS");
