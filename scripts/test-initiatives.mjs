import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";

import {
  INITIATIVE_CATALOGUE,
  getInitiative,
  getInitiativeProducts,
  getProductInitiative,
} from "../src/data/initiatives.js";

import {
  PRODUCT_CATALOGUE,
  getProduct,
} from "../src/data/products.js";

import {
  getProductPath,
  getProductContactTarget,
} from "../src/data/productNavigation.js";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

assert.equal(INITIATIVE_CATALOGUE.length, 1);
assert.ok(Object.isFrozen(INITIATIVE_CATALOGUE));

const initiative = getInitiative("kontextai");
const members = getInitiativeProducts(initiative.id);

assert.equal(initiative.name, "KONTEXT AI");
assert.ok(Object.isFrozen(initiative));
assert.ok(Object.isFrozen(members));

assert.deepEqual(
  members.map((product) => product.id),
  ["govknowledge", "kontextai"],
);

assert.deepEqual(
  members.map((product) => product.name),
  ["GovKnowledge", "Capture Hub"],
);

assert.equal(PRODUCT_CATALOGUE.length, 2);

assert.notEqual(
  initiative,
  getProduct("kontextai"),
);

assert.notEqual(
  initiative.name,
  getProduct("kontextai").name,
);

for (const product of members) {
  assert.equal(product.initiativeId, initiative.id);
  assert.equal(getProductInitiative(product.id), initiative);
  assert.equal(getProduct(product.id), product);
}

assert.throws(() => getInitiative("unknown"));
assert.throws(() => getInitiativeProducts("unknown"));
assert.throws(() => getProductInitiative("unknown"));

assert.equal(getProduct("govknowledge").featured, true);
assert.equal(getProduct("kontextai").commercialStatus, "proposed");

console.log("Separate initiative and product identities: PASS");
console.log("Two canonical initiative members: PASS");
console.log("No additional product introduced: PASS");
console.log("Canonical product references reused: PASS");
console.log("Commercial status preserved: PASS");
console.log("Invalid initiative input rejected: PASS");

const requiredKeys = [
  "eyebrow",
  "title",
  "description",
  "membershipLabel",
  "independence",
];

const intents = {
  govknowledge: "demo",
  kontextai: "assessment",
};

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");

  const bundle = i18n.getResourceBundle(
    language,
    "products",
  ).initiatives.kontextai;

  assert.deepEqual(
    Object.keys(bundle).sort(),
    [...requiredKeys].sort(),
  );

  for (const key of requiredKeys) {
    assert.equal(typeof bundle[key], "string");
    assert.ok(bundle[key].trim());
    assert.equal(
      t(`${initiative.translationKey}.${key}`),
      bundle[key],
    );
  }

  for (const product of members) {
    assert.equal(
      getProductPath(language, product.id),
      `/${language}/products/${product.slug}`,
    );

    assert.deepEqual(
      getProductContactTarget(language, product.id),
      {
        pathname: `/${language}/contact`,
        search: `?interest=${product.id}&intent=${intents[product.id]}`,
      },
    );
  }
}

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).initiatives.kontextai;

assert.match(fr.description, /num\u00e9risation/u);
assert.match(fr.independence, /ind\u00e9pendamment/u);
assert.equal(fr.membershipLabel, "Une solution KONTEXT AI");

console.log("Bilingual initiative content: PASS");
console.log("Independent and complementary solutions: PASS");
console.log("Existing product routes preserved: PASS");
console.log("Existing product contact intents preserved: PASS");
console.log("Critical French accents: PASS");

const assetPath =
  `src/assets/branding/${initiative.logoPath}`;

const logo = fs.readFileSync(assetPath);

assert.equal(logo.length, 43094);

assert.equal(
  createHash("sha256").update(logo).digest("hex"),
  "d7b8dbe9d1c59c9a704c43982819d689b04a57b74d06b0f5e000ea6fb3f64ed5",
);

assert.equal(
  getProduct("govknowledge").logoName,
  "govknowledge-logo.png",
);

assert.equal(
  getProduct("kontextai").logoName,
  "kontextai-logo.png",
);

assert.equal(
  initiative.logoPath,
  "initiatives/kontextai-logo.webp",
);

console.log("Original initiative logo integrity: PASS");
console.log("Independent product branding locations: PASS");
console.log("New initiative translation keys per language: 5");

console.log("\nAll initiative foundation tests: PASS");


for (const language of SUPPORTED_LANGUAGES) {
  const companyProducts =
    i18n.getResourceBundle(language, "products")
      .initiatives.kontextai;

  assert.ok(
    companyProducts.membershipLabel.includes("KONTEXT AI")
  );

  for (const value of Object.values(companyProducts)) {
    assert.doesNotMatch(value, /\binitiative\b/iu);
  }

  assert.ok(companyProducts.description.includes("GovKnowledge"));
  assert.ok(companyProducts.description.includes("Capture Hub"));
}

console.log("KONTEXT AI company positioning: PASS");
console.log("Both document solutions presented: PASS");
console.log("Legacy initiative language excluded: PASS");
