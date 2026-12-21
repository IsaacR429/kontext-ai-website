import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES
} from "../src/i18n/index.js";

import { getProduct } from "../src/data/products.js";

await i18nReady;

const ids = [
  "understand",
  "find",
  "analyze",
  "efficiency",
  "memory",
  "governance"
];

const details = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
  "utf8"
);

const component = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeIntelligence.jsx",
  "utf8"
);

assert.equal(
  details.split("<GovKnowledgeIntelligence t={t} />").length,
  2
);

assert.equal(
  details.split("<IntegrationPositioning t={t} />").length,
  2
);

assert.ok(details.includes("<GovKnowledgeVision />"));
assert.ok(details.includes("<GovKnowledgeExperience"));
assert.ok(details.includes("<GovKnowledgeEvaluation"));

assert.ok(
  details.indexOf("<DemonstrationPreview") <
  details.indexOf("<GovKnowledgeIntelligence")
);

assert.ok(component.includes("capabilities.map"));
assert.ok(component.includes("govknowledge-intelligence-heading"));
assert.ok(component.includes("sm:grid-cols-2"));
assert.ok(component.includes("lg:grid-cols-3"));
assert.ok(!component.includes("<h1"));

assert.equal(
  getProduct("govknowledge").name,
  "GovKnowledge"
);

assert.equal(
  getProduct("kontextai").name,
  "Capture Hub"
);

assert.equal(
  getProduct("kontextai").commercialStatus,
  "proposed"
);

for (const language of SUPPORTED_LANGUAGES) {
  const products = i18n.getResourceBundle(
    language,
    "products"
  );

  const home = i18n.getResourceBundle(
    language,
    "home"
  );

  const intelligence = products.govknowledgeIntelligence;

  const t = i18n.getFixedT(language, "products");

  assert.ok(intelligence);
  assert.ok(!products.govknowledgePackages);

  assert.deepEqual(
    Object.keys(intelligence.items).sort(),
    [...ids].sort()
  );

  for (const id of ids) {
    const item = intelligence.items[id];

    for (const key of ["title", "description"]) {
      const location =
        "govknowledgeIntelligence.items." + id + "." + key;

      assert.ok(item[key].trim());
      assert.equal(t(location), item[key]);
    }
  }

  for (const key of [
    "eyebrow",
    "title",
    "intro",
    "availability"
  ]) {
    assert.equal(
      t("govknowledgeIntelligence." + key),
      intelligence[key]
    );
  }

  assert.match(
    intelligence.availability,
    language === "fr"
      ? /en cours de développement/u
      : /under development/i
  );

  assert.match(
    products.homepage.govknowledge.headline,
    language === "fr"
      ? /intelligence institutionnelle/u
      : /institutional intelligence/i
  );

  assert.match(
    products.homepage.govknowledge.description,
    language === "fr"
      ? /droits d.accès/u
      : /access permissions/i
  );

  for (const id of ["paper", "control", "ai"]) {
    assert.ok(
      home.priorities.items[id].response
        .includes("GovKnowledge")
    );
  }

  assert.match(
    home.priorities.items.payments.response,
    /prototype/i
  );

  assert.equal(
    Object.keys(products.govknowledge.vision.stages).length,
    4
  );
}

console.log("Institutional intelligence positioning: PASS");
console.log("Six bilingual institutional capabilities: PASS");
console.log("Commercial packages excluded: PASS");
console.log("Integration component reused: PASS");
console.log("Commercial maturity disclosure: PASS");
console.log("Original product identities preserved: PASS");
console.log("Regional positioning preserved: PASS");
