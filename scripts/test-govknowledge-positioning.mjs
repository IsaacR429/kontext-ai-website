import assert from "node:assert/strict";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

for (const language of SUPPORTED_LANGUAGES) {
  const products =
    i18n.getResourceBundle(language, "products");

  const product = products.govknowledge;

  const t = i18n.getFixedT(language, "products");

  assert.equal(
    t("govknowledge.headline"),
    product.headline,
  );

  assert.equal(
    t("govknowledge.description"),
    product.description,
  );

  assert.match(
    product.headline,
    /décisions|decisions/i,
  );

  assert.match(
    product.description,
    /intelligence artificielle|artificial intelligence/i,
  );

  assert.match(
    product.description,
    /sources/i,
  );

  assert.match(
    product.description,
    /accès|access/i,
  );

  assert.match(
    product.description,
    /mémoire|institutional knowledge/i,
  );

  assert.ok(
    product.description.trim().split(/\s+/u).length <= 55,
  );

  const benefitIds = [
    "access",
    "sources",
    "security",
    "audit",
  ];

  assert.deepEqual(
    Object.keys(product.benefits).sort(),
    [...benefitIds].sort(),
  );

  for (const id of benefitIds) {
    for (const field of ["title", "description"]) {
      const key =
        "govknowledge.benefits." + id + "." + field;

      const value = product.benefits[id][field];

      assert.ok(value.trim().length > 5);
      assert.equal(t(key), value);
    }
  }

  assert.match(
    product.benefits.sources.description,
    /sources/i,
  );

  assert.match(
    product.benefits.security.description,
    /accès|access/i,
  );

  assert.match(
    product.benefits.audit.description,
    /enregistrées|recorded/i,
  );

  assert.match(
    product.detailPage.previewDescription,
    /démonstration|demonstration/i,
  );

  assert.ok(
    products.govknowledgeIntelligence.availability.trim(),
  );

  assert.equal(
    Object.keys(
      products.govknowledgeIntelligence.items,
    ).length,
    6,
  );

  const publicCopy = [
    product.headline,
    product.description,
    JSON.stringify(product.benefits),
    product.detailPage.previewDescription,
  ].join(" ");

  assert.doesNotMatch(
    publicCopy,
    /\b(?:packages?|OCR|SDK|API|LLM)\b/iu,
  );
}

console.log("Bilingual flagship positioning: PASS");
console.log("Institutional memory: PASS");
console.log("AI positioning: PASS");
console.log("Four organizational benefits: PASS");
console.log("Decision and source verification: PASS");
console.log("Confidentiality and access controls: PASS");
console.log("Recorded activity qualification: PASS");
console.log("Six institutional capabilities retained: PASS");
console.log("Commercial maturity disclosure retained: PASS");
console.log("Internal package terminology excluded: PASS");
