import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import { getProduct } from "../src/data/products.js";

import {
  getProductPath,
  getProductContactTarget,
} from "../src/data/productNavigation.js";

await i18nReady;

const product = getProduct("kontextai");
const prefix = "kontextai.detailPage";

const objectiveIds = [
  "preservation",
  "accessibility",
  "continuity",
];

const visualStepIds = [
  "capture",
  "structure",
  "delivery",
];

const requiredKeys = [
  "title",
  "description",
  "previewTitle",
  "previewDescription",
  "closingTitle",
  "closingDescription",
  ...objectiveIds.flatMap((id) => [
    `objectives.${id}.title`,
    `objectives.${id}.description`,
  ]),
];

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    return value !== null && typeof value === "object"
      ? flatten(value, fullKey)
      : [[fullKey, value]];
  });
}

assert.equal(requiredKeys.length, 12);
assert.equal(product.featured, false);
assert.equal(product.commercialStatus, "proposed");
assert.equal(product.imageName, "kontextai-capture-hub.webp");
assert.equal(product.logoName, "kontextai-logo.png");

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");

  const bundle = i18n.getResourceBundle(
    language,
    "products",
  ).kontextai;

  const dictionary = Object.fromEntries(
    flatten(bundle.detailPage),
  );

  assert.deepEqual(
    Object.keys(dictionary).sort(),
    [...requiredKeys].sort(),
  );

  for (const key of requiredKeys) {
    const value = dictionary[key];

    assert.equal(typeof value, "string", key);
    assert.ok(value.trim().length > 0, key);
    assert.equal(t(`${prefix}.${key}`), value);
  }

  assert.deepEqual(
    Object.keys(bundle.detailPage.objectives).sort(),
    [...objectiveIds].sort(),
  );

  for (const id of visualStepIds) {
    assert.ok(bundle.visual.steps[id].trim());
  }

  assert.ok(bundle.status.trim());
  assert.ok(bundle.independence.trim());

  assert.equal(
    getProductPath(language, "kontextai"),
    `/${language}/products/kontextai`,
  );

  assert.equal(
    getProductPath(language, "govknowledge"),
    `/${language}/products/govknowledge`,
  );

  assert.deepEqual(
    getProductContactTarget(language, product.id),
    {
      pathname: `/${language}/contact`,
      search: "?interest=kontextai&intent=assessment",
    },
  );
}

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).kontextai;

const en = i18n.getResourceBundle(
  "en",
  "products",
).kontextai;

assert.match(fr.detailPage.title, /num\u00e9risation/u);
assert.match(fr.detailPage.title, /Au-del\u00e0/u);

assert.match(
  fr.detailPage.objectives.preservation.description,
  /obligations de conservation des originaux/u,
);

assert.match(
  en.detailPage.objectives.preservation.description,
  /obligations to retain original documents/i,
);

assert.match(fr.status, /Offre en pr\u00e9paration/u);
assert.match(fr.detailPage.previewDescription, /qualit\u00e9/u);

console.log("Three documentary project objectives: PASS");
console.log("Bilingual dedicated content resolved: PASS");
console.log("Critical French accents: PASS");
console.log("Original document retention distinction: PASS");
console.log("Proposed commercial status preserved: PASS");
console.log("Localized assessment and related product paths: PASS");

const overviewSource = fs.readFileSync(
  "src/pages/products/ProductOverviewPage.jsx",
  "utf8",
);

const detailSource = fs.readFileSync(
  "src/pages/products/kontextai/KontextAIDetails.jsx",
  "utf8",
);

const previewSource = fs.readFileSync(
  "src/components/media/ProductPreview.jsx",
  "utf8",
);

assert.match(
  overviewSource,
  /govknowledge:\s*GovKnowledgeDetails/,
);

assert.match(
  overviewSource,
  /kontextai:\s*KontextAIDetails/,
);

assert.ok(
  overviewSource.includes(
    'product.commercialStatus === "proposed"',
  ),
);

assert.ok(
  overviewSource.includes(
    "PRODUCT_DETAIL_SECTIONS[product.id]",
  ),
);

assert.ok(detailSource.includes("objectiveIds.map"));
assert.ok(detailSource.includes("visualStepIds.map"));
assert.ok(detailSource.includes("<ProductPreview"));

assert.ok(
  detailSource.includes(
    'getProductPath(language, "govknowledge")',
  ),
);

assert.ok(
  detailSource.includes(
    "getProductContactTarget(language, product.id)",
  ),
);

assert.ok(
  detailSource.includes('t("kontextai.independence")'),
);

assert.ok(previewSource.includes("product.imageName"));
assert.ok(!/<main\b|<h1\b/.test(detailSource));

for (const id of [
  "kontextai-documentary-value",
  "kontextai-project-preview",
  "kontextai-complementarity",
]) {
  assert.ok(detailSource.includes(`id="${id}"`));
}

console.log("Independent product composition: PASS");
console.log("Existing GovKnowledge composition preserved: PASS");
console.log("Reusable product media preview: PASS");
console.log("Canonical visual stages reused: PASS");
console.log("Complementary product navigation: PASS");
console.log("Existing assessment contact intent: PASS");
console.log("Stable section identities: PASS");
console.log("New translation keys per language:", requiredKeys.length);

console.log("\nAll KontextAI page tests: PASS");


assert.equal(product.name, "Capture Hub");
assert.equal(product.slug, "kontextai");
assert.equal(product.commercialStatus, "proposed");

assert.ok(
  fr.status.includes("capacités de traitement")
);

assert.ok(
  fr.status.includes("déploiement")
);

console.log("Independent Capture Hub branding: PASS");
console.log("Stable product URL: PASS");
console.log("Assessment-dependent deployment: PASS");
