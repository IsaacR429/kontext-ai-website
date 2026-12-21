import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  getProduct,
  GOVKNOWLEDGE_VISION_STAGES,
} from "../src/data/products.js";

await i18nReady;

// Terms deliberately excluded from the current public product copy.
// Any future disclosure requires an explicit editorial decision.

const restrictedTerms = [
  /\bLAMs?\b/i,
  /\bLLMs?\b/i,
  /large action models?/i,
  /\bOCR\b/i,
  /\bSDK\b/i,
  /\bAPIs?\b/i,
  /\bembeddings?\b/i,
  /vector database/i,
  /context.graph/i,
  /\bOPEX\b/i,
  /\bInoTec\b/i,
  /\bibml\b/i,
  /\bSCAMAX\b/i,
  /\bCoretex\b/i,
  /\bCertainScan\b/i,
];

let checkedValues = 0;

function inspect(value, key) {
  if (value !== null && typeof value === "object") {
    for (const [childKey, child] of Object.entries(value)) {
      inspect(child, `${key}.${childKey}`);
    }
    return;
  }

  assert.equal(typeof value, "string");

  for (const pattern of restrictedTerms) {
    assert.ok(
      !pattern.test(value),
      `Review public disclosure: ${key}, ${pattern}`
    );
  }

  checkedValues += 1;
}

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary =
    i18n.getResourceBundle(language, "products");

  inspect(dictionary, language);

  assert.equal(
    Object.keys(dictionary.govknowledge.vision.stages).length,
    4
  );
}

console.log("Public product disclosure policy: PASS");
console.log("Product translation values checked:", checkedValues);

assert.equal(
  getProduct("govknowledge").logoName,
  "govknowledge-logo.png"
);

assert.equal(
  getProduct("govknowledge").imageName,
  "govknowledge-dashboard.webp"
);

assert.equal(
  getProduct("kontextai").imageName,
  "kontextai-capture-hub.webp"
);

assert.equal(GOVKNOWLEDGE_VISION_STAGES.length, 4);

assert.equal(
  GOVKNOWLEDGE_VISION_STAGES.filter(
    (stage) => stage.status === "foundation"
  ).length,
  1
);

console.log("Product vision and media contracts preserved: PASS");

const section = fs.readFileSync(
  "src/pages/home/sections/GovKnowledgeSection.jsx",
  "utf8"
);

const teaser = fs.readFileSync(
  "src/pages/home/sections/HomeProductTeaser.jsx",
  "utf8",
);

const preview = fs.readFileSync(
  "src/components/media/ProductPreview.jsx",
  "utf8",
);

assert.match(
  section,
  /bg-white\s+text-\[var\(--bmc-dark\)\]/
);

assert.ok(section.includes("<HomeProductTeaser"));

assert.ok(
  teaser.includes("<ProductBrand product={product} />")
);

const videoBand = fs.readFileSync(
  "src/components/media/ProductVideoBand.jsx",
  "utf8",
);

const catalogue = fs.readFileSync(
  "src/pages/products/ProductsPage.jsx",
  "utf8",
);

assert.ok(
  preview.includes("bg-[var(--bmc-navy)]") &&
  teaser.includes("<ProductVideoBand") &&
  catalogue.includes("<ProductVideoBand") &&
  videoBand.includes("<ProductPreview")
);

assert.ok(
  teaser.includes("components/media/ProductVideoBand.jsx") &&
  catalogue.includes("components/media/ProductVideoBand.jsx") &&
  videoBand.includes('import ProductPreview from "./ProductPreview.jsx"')
);

console.log("Shared product media chain preserved: PASS");

assert.ok(
  teaser.includes("getProductContactTarget(language, product.id)")
);

console.log("White product presentation configured: PASS");
console.log("Original logo and media container preserved: PASS");
console.log("Demonstration CTA preserved: PASS");

console.log("\nAll public product presentation tests: PASS");
