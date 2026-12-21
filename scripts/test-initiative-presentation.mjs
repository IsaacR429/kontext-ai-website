import assert from "node:assert/strict";
import fs from "node:fs";

import {
  getInitiative,
  getInitiativeProducts,
} from "../src/data/initiatives.js";

import {
  PRODUCT_CATALOGUE,
} from "../src/data/products.js";

const initiative = getInitiative("kontextai");
const members = getInitiativeProducts(initiative.id);

assert.deepEqual(
  members.map((product) => product.id),
  PRODUCT_CATALOGUE.map((product) => product.id),
);

assert.equal(members.length, 2);

assert.ok(
  fs.existsSync(
    `src/assets/branding/${initiative.logoPath}`,
  ),
);

const read = (path) => fs.readFileSync(path, "utf8");

const component = read(
  "src/components/sections/InitiativeIntro.jsx",
);

const homepage = read(
  "src/pages/home/HomePage.jsx",
);

const catalogue = read(
  "src/pages/products/ProductsPage.jsx",
);

const router = read("src/app/router.jsx");

assert.ok(component.includes("initiative.translationKey"));
assert.ok(component.includes("aria-labelledby={headingId}"));
assert.ok(component.includes("<h2"));
assert.ok(component.includes("section-eyebrow"));
assert.ok(component.includes("initiative-${initiative.id}"));
assert.ok(!component.includes("initiative.logoPath"));
assert.ok(!component.includes("<img"));
assert.ok(!component.includes("initiativeLogos"));
assert.ok(!/<main\b|<h1\b/.test(component));

const intro = "<InitiativeIntro initiative={initiative} />";

for (const source of [homepage, catalogue]) {
  assert.ok(source.includes(intro));
  assert.ok(source.includes('getInitiative("kontextai")'));
  assert.equal(source.split(intro).length - 1, 1);
}

assert.ok(homepage.includes("<SectorsSection />"));
assert.ok(homepage.includes("<GovKnowledgeSection />"));
assert.ok(homepage.includes("<KontextAISection />"));

assert.ok(
  homepage.indexOf("<SectorsSection />") <
    homepage.indexOf(intro),
);

assert.ok(
  homepage.indexOf(intro) <
    homepage.indexOf("<GovKnowledgeSection />"),
);

assert.ok(
  homepage.indexOf("<GovKnowledgeSection />") <
    homepage.indexOf("<KontextAISection />"),
);

assert.ok(
  catalogue.includes("getInitiativeProducts(initiative.id)"),
);

assert.ok(catalogue.includes("initiativeProducts.map"));

assert.ok(
  catalogue.indexOf(intro) <
    catalogue.indexOf("initiativeProducts.map"),
);

assert.ok(
  catalogue.includes("getProductPath(language, product.id)"),
);

assert.ok(
  catalogue.includes('product.commercialStatus === "proposed"'),
);

assert.ok(router.includes("PRODUCT_CATALOGUE.map"));

console.log("Shared company product introduction: PASS");
console.log("Redundant product introduction logo excluded: PASS");
console.log("Initiative positioned before homepage solutions: PASS");
console.log("Catalogue membership derived from registry: PASS");
console.log("Both existing solutions retained: PASS");
console.log("Complete product router registry preserved: PASS");
console.log("Dedicated product destinations preserved: PASS");
console.log("Capture Hub proposed status preserved: PASS");

console.log("\nAll initiative presentation tests: PASS");
