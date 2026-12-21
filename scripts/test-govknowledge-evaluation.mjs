import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

const prefix = "govknowledge.evaluation";

const governanceIds = [
  "access",
  "verification",
  "oversight",
  "accountability",
];

const measurementIds = [
  "productivity",
  "informationQuality",
  "knowledgePreservation",
  "operationalEfficiency",
  "governance",
  "adoption",
];

const adoptionIds = [
  "understand",
  "scope",
  "evaluate",
  "expand",
];

const requiredKeys = [
  "governanceTitle",
  "governanceDescription",
  "measurementTitle",
  "measurementDescription",
  "adoptionTitle",
  "adoptionDescription",
  ...governanceIds.flatMap((id) => [
    `governance.${id}.question`,
    `governance.${id}.answer`,
  ]),
  ...measurementIds.flatMap((id) => [
    `measurements.${id}.title`,
    `measurements.${id}.indicator`,
  ]),
  ...adoptionIds.flatMap((id) => [
    `adoption.${id}.title`,
    `adoption.${id}.description`,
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

assert.equal(requiredKeys.length, 34);
assert.equal(new Set(requiredKeys).size, 34);

const dictionaries = {};

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");
  const bundle = i18n.getResourceBundle(
    language,
    "products",
  ).govknowledge.evaluation;

  const dictionary = Object.fromEntries(flatten(bundle));

  dictionaries[language] = dictionary;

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
    Object.keys(bundle.governance).sort(),
    [...governanceIds].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.measurements).sort(),
    [...measurementIds].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.adoption).sort(),
    [...adoptionIds].sort(),
  );

  for (const id of governanceIds) {
    assert.ok(
      bundle.governance[id].question.endsWith("?"),
    );
  }

  for (const id of measurementIds) {
    assert.ok(
      !/\d+(?:[.,]\d+)?\s*%/.test(
        bundle.measurements[id].indicator,
      ),
    );
  }
}

assert.match(
  dictionaries.fr.governanceTitle,
  /c\u0153ur/u,
);

assert.match(
  dictionaries.fr["measurements.informationQuality.title"],
  /Qualit\u00e9/u,
);

assert.match(
  dictionaries.fr["adoption.scope.title"],
  /p\u00e9rim\u00e8tre/u,
);

assert.match(
  dictionaries.fr["governance.accountability.answer"],
  /jugement professionnel/u,
);

assert.match(
  dictionaries.en["governance.accountability.answer"],
  /professional judgment/i,
);

assert.match(
  dictionaries.fr.measurementDescription,
  /sans pr\u00e9sumer/u,
);

assert.match(
  dictionaries.en.measurementDescription,
  /without assuming/i,
);

console.log("Four institutional governance questions: PASS");
console.log("Six proposed evaluation dimensions: PASS");
console.log("Four progressive adoption stages: PASS");
console.log("Bilingual evaluation content resolved: PASS");
console.log("Critical French accents: PASS");
console.log("Human responsibility positioning: PASS");
console.log("No fabricated numerical performance claims in indicators: PASS");
console.log("Evaluation rather than guaranteed performance: PASS");

const evaluationSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeEvaluation.jsx",
  "utf8",
);

const detailSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
  "utf8",
);

for (const id of [
  ...governanceIds,
  ...measurementIds,
  ...adoptionIds,
]) {
  assert.ok(evaluationSource.includes(`"${id}"`));
}

assert.ok(evaluationSource.includes("governanceIds.map"));
assert.ok(evaluationSource.includes("measurementIds.map"));
assert.ok(evaluationSource.includes("adoptionIds.map"));

assert.ok(evaluationSource.includes("<dl"));
assert.ok(evaluationSource.includes("<dt"));
assert.ok(evaluationSource.includes("<dd"));
assert.ok(evaluationSource.includes("<ol"));

for (const id of [
  "govknowledge-governance",
  "govknowledge-measurement",
  "govknowledge-adoption",
]) {
  assert.ok(
    evaluationSource.includes(`id="${id}"`),
  );
}

assert.ok(!/<main\b|<h1\b/.test(evaluationSource));

const experiencePosition = detailSource.indexOf(
  "<GovKnowledgeExperience",
);

const previewPosition = detailSource.indexOf(
  "<DemonstrationPreview",
);

const evaluationPosition = detailSource.indexOf(
  "<GovKnowledgeEvaluation",
);

const visionPosition = detailSource.indexOf(
  "<GovKnowledgeVision",
);

assert.ok(previewPosition >= 0);
assert.ok(experiencePosition > previewPosition);
assert.ok(evaluationPosition > experiencePosition);
assert.ok(visionPosition > evaluationPosition);

console.log("Compact governance and measurement presentation: PASS");
console.log("Stable evaluation section anchors: PASS");
console.log("Existing experience and demonstration preserved: PASS");
console.log("Existing future vision preserved: PASS");
console.log("New translation keys per language:", requiredKeys.length);

console.log("\nAll GovKnowledge evaluation tests: PASS");


{
  const commercialDictionaries = {};

  for (const language of SUPPORTED_LANGUAGES) {
    const bundle = i18n.getResourceBundle(language, "products");
    const content = bundle.govknowledge.commercial;
    const t = i18n.getFixedT(language, "products");

    assert.deepEqual(Object.keys(content).sort(), [
      "economicValue", "integration", "sovereignty"
    ]);

    assert.equal(Object.keys(content.integration.principles).length, 3);
    assert.equal(Object.keys(content.sovereignty.controls).length, 5);
    assert.equal(Object.keys(content.sovereignty.deployment.options).length, 4);

    assert.equal(
      Object.keys(content.economicValue.existingServices.opportunities).length,
      4
    );

    assert.equal(
      Object.keys(content.economicValue.newServices.opportunities).length,
      5
    );

    const entries = flatten(content);
    commercialDictionaries[language] = entries.map(([key]) => key).sort();

    for (const [key, value] of entries) {
      assert.equal(typeof value, "string");
      assert.ok(value.trim().length > 0);
      assert.equal(t("govknowledge.commercial." + key), value);
      assert.ok(!/\d+(?:[.,]\d+)?\s*%/.test(value));
    }

    assert.equal(Object.keys(bundle.govknowledge.benefits).length, 4);
    assert.equal(flatten(bundle.govknowledge.evaluation).length, 34);
  }

  assert.deepEqual(commercialDictionaries.fr, commercialDictionaries.en);

  const frCommercial =
    i18n.getResourceBundle("fr", "products").govknowledge.commercial;

  const enCommercial =
    i18n.getResourceBundle("en", "products").govknowledge.commercial;

  assert.equal(
    frCommercial.integration.title,
    "Nous ne rempla\u00e7ons pas. Nous connectons."
  );

  assert.equal(
    enCommercial.integration.title,
    "We don't replace. We connect."
  );

  assert.match(frCommercial.economicValue.model.qualification, /double comptabilisation/);
  assert.match(enCommercial.economicValue.model.qualification, /double counting/);

  assert.match(frCommercial.sovereignty.deployment.qualification, /contractuellement/);
  assert.match(enCommercial.sovereignty.deployment.qualification, /contractual validation/);

  console.log("Connected commercial content: PASS");
  console.log("Original benefits and evaluation retained: PASS");
  console.log("Bilingual commercial parity: PASS");
  console.log("Qualified deployment positioning: PASS");
  console.log("Economic value without guaranteed gains: PASS");
}


{
  const commercialSource = fs.readFileSync(
    "src/pages/products/govknowledge/GovKnowledgeCommercial.jsx",
    "utf8"
  );

  for (const component of [
    "IntegrationPositioning",
    "DataSovereignty",
    "EconomicValue",
    "DeploymentOptions",
    "InstitutionalValueModel",
    "ServiceOpportunity",
  ]) {
    assert.ok(commercialSource.includes("function " + component));
  }

  const context = detailSource.indexOf("<InstitutionalContext");
  const integration = detailSource.indexOf("<IntegrationPositioning");
  const preview = detailSource.indexOf("<DemonstrationPreview");

  assert.ok(context >= 0 && integration > context);
  assert.ok(preview > integration);

  const sovereignty = evaluationSource.indexOf("<DataSovereignty");
  const governance = evaluationSource.indexOf(
    'id="govknowledge-governance-heading"'
  );

  assert.ok(sovereignty >= 0 && governance > sovereignty);

  const economic = evaluationSource.indexOf("<EconomicValue");
  const measurement = evaluationSource.indexOf(
    'id="govknowledge-measurement-heading"'
  );

  assert.ok(economic >= 0 && measurement > economic);

  for (const id of [
    "integration",
    "sovereignty",
    "economic-value",
  ]) {
    assert.ok(
      commercialSource.includes('id="govknowledge-' + id + '"')
    );
  }

  for (const fragment of [
    "integrationIds.map",
    "sovereigntyIds.map",
    "deploymentIds.map",
    "valueItems.map",
    "existingServiceIds",
    "newServiceIds",
    "externalCondition",
    "qualification",
    "publicValue",
    "capacity",
    'href="#govknowledge-governance"',
    'href="#govknowledge-measurement"',
  ]) {
    assert.ok(commercialSource.includes(fragment), fragment);
  }

  assert.ok(evaluationSource.includes("<details"));
  assert.ok(evaluationSource.includes("<summary"));
  assert.ok(evaluationSource.includes("governanceIds.map"));
  assert.ok(evaluationSource.includes("measurementIds.map"));
  assert.ok(evaluationSource.includes("adoptionIds.map"));

  assert.ok(
    evaluationSource.includes(
      'prefix + ".governance." + id + ".answer"'
    )
  );

  assert.ok(!/<main\\b|<h1\\b/.test(commercialSource));

  console.log("Connected commercial presentation: PASS");
  console.log("Integration connected to institutional context: PASS");
  console.log("Sovereignty connected to existing governance: PASS");
  console.log("Economic value connected to existing evaluation: PASS");
  console.log("Existing governance answers retained: PASS");
}


assert.ok(
  evaluationSource.includes("sm:grid-cols-2 xl:grid-cols-3"),
);

assert.ok(
  evaluationSource.includes("sm:grid-cols-2 xl:grid-cols-4"),
);

assert.ok(
  evaluationSource.includes("index < adoptionIds.length - 1"),
);

console.log("Compact measurement grid: PASS");
console.log("Connected progressive adoption timeline: PASS");
