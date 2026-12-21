import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  PRODUCT_CATALOGUE,
  GOVKNOWLEDGE_VISION_STAGES,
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

assert.deepEqual(
  PRODUCT_CATALOGUE.map((product) => product.id),
  ["govknowledge", "kontextai"],
);

const govknowledge = getProduct("govknowledge");
const kontextai = getProduct("kontextai");

assert.equal(govknowledge.featured, true);
assert.equal(kontextai.featured, false);

assert.equal(
  kontextai.commercialStatus,
  "proposed",
);

assert.equal(
  GOVKNOWLEDGE_VISION_STAGES.length,
  4,
);

console.log("Two complementary product offerings: PASS");
console.log("GovKnowledge flagship preserved: PASS");
console.log("KontextAI commercial status: PASS");
console.log("GovKnowledge vision preserved: PASS");

assert.equal(
  kontextai.name,
  "Capture Hub",
);

assert.equal(
  kontextai.imageName,
  "kontextai-capture-hub.webp",
);

assert.equal(
  kontextai.logoName,
  "kontextai-logo.png",
);

assert.notEqual(
  kontextai.imageName,
  govknowledge.imageName,
);

assert.notEqual(
  kontextai.logoName,
  govknowledge.logoName,
);

console.log("Independent product media slots: PASS");

assert.deepEqual(
  kontextai.benefitIds,
  ["capture", "structure", "quality", "integration"],
);

for (const id of kontextai.expertiseIds) {
  assert.equal(getExpertise(id).id, id);
}

for (const id of kontextai.sectorIds) {
  assert.equal(getSector(id).id, id);
}

console.log("KontextAI capability references: PASS");
console.log("KontextAI sector references: PASS");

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
    i18n.getResourceBundle("fr", "products").kontextai,
  ),
);

const en = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("en", "products").kontextai,
  ),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

// Foundation keys are validated independently below.

console.log("KontextAI dictionary parity: PASS");

const requiredKeys = [
  "eyebrow",
  "headline",
  "description",
  "status",
  "independence",
  "cta",
  "visual.title",
  "visual.steps.capture",
  "visual.steps.structure",
  "visual.steps.delivery",
  "visual.imageAlt",
  ...kontextai.benefitIds.flatMap((id) => [
    `benefits.${id}.title`,
    `benefits.${id}.description`,
  ]),
];

assert.equal(requiredKeys.length, 19);
assert.equal(new Set(requiredKeys).size, 19);

// Protect the original foundation groups independently of
// additional content namespaces, which have dedicated tests.
const foundationRoots = new Set(
  requiredKeys.map((key) => key.split(".")[0]),
);

for (const dictionary of [fr, en]) {
  const foundationKeys = Object.keys(dictionary).filter(
    (key) => foundationRoots.has(key.split(".")[0]),
  );

  assert.deepEqual(
    foundationKeys.sort(),
    [...requiredKeys].sort(),
  );
}

console.log("Original 19-key KontextAI foundation: PASS");
console.log("Independent content extensions supported: PASS");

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
    assert.equal(t(`kontextai.${key}`), value);
    assert.ok(!value.includes("\uFFFD"));
  }

  assert.equal(
    getPagePath(language, "contact"),
    `/${language}/contact`,
  );
}

assert.match(
  fr.headline,
  /num\u00e9rique/,
);

assert.match(
  fr["benefits.quality.title"],
  /qualit\u00e9/,
);

assert.match(
  fr.independence,
  /ind\u00e9pendamment/,
);

assert.match(
  en.independence,
  /independently/,
);

console.log("French character encoding: PASS");
console.log("Bilingual content resolution: PASS");
console.log("Independent deployment positioning: PASS");

const sectionSource = fs.readFileSync(
  "src/pages/home/sections/KontextAISection.jsx",
  "utf8",
);

const teaserSource = fs.readFileSync(
  "src/pages/home/sections/HomeProductTeaser.jsx",
  "utf8",
);

assert.ok(
  sectionSource.includes("<HomeProductTeaser"),
);

assert.ok(
  teaserSource.includes(
    "getProductContactTarget(language, product.id)",
  ),
);

const homePageSource = fs.readFileSync(
  "src/pages/home/HomePage.jsx",
  "utf8",
);

assert.ok(
  homePageSource.indexOf("<KontextAISection />") >
  homePageSource.indexOf("<GovKnowledgeSection />"),
);

console.log("Assessment CTA intent configured: PASS");
console.log("Homepage product order: PASS");
console.log(
  "KontextAI foundation translation keys:",
  requiredKeys.length,
);

console.log(
  "KontextAI extension translation keys:",
  Object.keys(fr).length - requiredKeys.length,
);

console.log(
  "KontextAI total translation keys:",
  Object.keys(fr).length,
);

// Diagnostic only: detect possible earlier encoding damage.
const existingVision = flatten(
  i18n.getResourceBundle("fr", "products")
    .govknowledge.vision,
);

const suspicious = existingVision.filter(
  ([, value]) =>
    typeof value === "string" &&
    /[?\uFFFD]/.test(value),
);

if (suspicious.length > 0) {
  console.warn(
    "Review existing French vision encoding:",
    suspicious.map(([key]) => key).join(", "),
  );
} else {
  console.log("Existing French vision encoding check: PASS");
}

console.log("\nAll KontextAI foundation tests: PASS");
