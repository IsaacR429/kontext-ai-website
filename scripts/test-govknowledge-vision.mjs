import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  GOVKNOWLEDGE_VISION_STAGES,
  getProduct,
} from "../src/data/products.js";

const expectedStages = [
  ["knowledge", "foundation"],
  ["decision", "planned"],
  ["operations", "planned"],
  ["action", "longTerm"],
];

assert.deepEqual(
  GOVKNOWLEDGE_VISION_STAGES.map(
    (stage) => [stage.id, stage.status],
  ),
  expectedStages,
);

assert.ok(
  Object.isFrozen(GOVKNOWLEDGE_VISION_STAGES),
);

for (const stage of GOVKNOWLEDGE_VISION_STAGES) {
  assert.ok(Object.isFrozen(stage));
}

assert.equal(
  GOVKNOWLEDGE_VISION_STAGES.filter(
    (stage) => stage.status === "foundation",
  ).length,
  1,
);

assert.equal(
  getProduct("govknowledge").featured,
  true,
);

console.log("Four progressive capability layers: PASS");
console.log("Canonical vision registry: PASS");
console.log("Current and future capability separation: PASS");
console.log("Existing flagship positioning preserved: PASS");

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
  flatten(
    i18n.getResourceBundle("fr", "products")
      .govknowledge.vision,
  ),
);

const en = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("en", "products")
      .govknowledge.vision,
  ),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

console.log("Vision dictionary parity: PASS");

const requiredKeys = [
  "eyebrow",
  "title",
  "description",
  "status.foundation",
  "status.planned",
  "status.longTerm",
  "security.title",
  "security.description",
  "efficiency.title",
  "efficiency.description",
  ...GOVKNOWLEDGE_VISION_STAGES.flatMap(
    (stage) => [
      `stages.${stage.id}.title`,
      `stages.${stage.id}.description`,
    ],
  ),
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

    assert.equal(
      t(`govknowledge.vision.${key}`),
      value,
    );
  }
}

assert.equal(
  Object.keys(fr).length,
  18,
);

assert.equal(
  getProduct("govknowledge").logoName,
  "govknowledge-logo.png",
);

assert.equal(
  getProduct("govknowledge").imageName,
  "govknowledge-dashboard.webp",
);

console.log("All vision translations resolved: PASS");
console.log("Security and efficiency content: PASS");
console.log("Branding and media references preserved: PASS");
console.log("Vision keys per language:", Object.keys(fr).length);

console.log("\nAll GovKnowledge vision tests: PASS");

const visionSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeVision.jsx",
  "utf8",
);

const detailSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
  "utf8",
);

const commercialSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeCommercial.jsx",
  "utf8",
);

for (const fragment of [
  "GOVKNOWLEDGE_VISION_STAGES.map",
  'stage.status === "foundation"',
  "index < GOVKNOWLEDGE_VISION_STAGES.length - 1",
  "sm:grid-cols-2 xl:grid-cols-4",
  "${prefix}.status.${stage.status}",
  "${prefix}.stages.${stage.id}.description",
  "${prefix}.${principle}.description",
]) {
  assert.ok(visionSource.includes(fragment), fragment);
}

for (const anchor of [
  "govknowledge-sovereignty",
  "govknowledge-economic-value",
]) {
  assert.ok(visionSource.includes("#" + anchor));
  assert.ok(commercialSource.includes('id="' + anchor + '"'));
}

const closingPosition = detailSource.indexOf(
  'aria-labelledby="govknowledge-contact-heading"'
);

assert.ok(closingPosition >= 0);

const closingSource = detailSource.slice(closingPosition);

assert.ok(closingSource.includes("regional-pattern"));
assert.ok(closingSource.includes("bg-[var(--bmc-navy)]"));
assert.ok(closingSource.includes("bg-white!"));

assert.ok(
  closingSource.includes(
    "getProductContactTarget(language, product.id)"
  )
);

assert.ok(
  closingSource.includes("common:actions.requestDemo")
);

assert.ok(!/<main\b|<h1\b/.test(visionSource));

console.log("Connected four-stage capability roadmap: PASS");
console.log("Original capability availability labels: PASS");
console.log("Security connected to data sovereignty: PASS");
console.log("Efficiency connected to economic value: PASS");
console.log("Closing demonstration CTA preserved: PASS");
