import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import { getProduct } from "../src/data/products.js";
import { getSector } from "../src/data/sectors.js";

await i18nReady;

const product = getProduct("kontextai");
const prefix = "kontextai.project";

const scenarioIds = [
  ...product.sectorIds,
  "ongoing",
];

const preparationIds = [
  "volume",
  "condition",
  "diversity",
  "organization",
  "quality",
  "governance",
  "intendedUse",
  "delivery",
];

const requiredKeys = [
  "title",
  "description",
  "examplesLabel",
  "objectiveLabel",
  "preparationTitle",
  "preparationDescription",
  "note",
  ...scenarioIds.flatMap((id) => [
    `scenarios.${id}.title`,
    `scenarios.${id}.documents`,
    `scenarios.${id}.objective`,
  ]),
  ...preparationIds.flatMap((id) => [
    `preparation.${id}.title`,
    `preparation.${id}.description`,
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

assert.equal(product.commercialStatus, "proposed");
assert.equal(product.sectorIds.length, 4);

assert.equal(scenarioIds.length, 5);
assert.equal(new Set(scenarioIds).size, 5);

assert.equal(preparationIds.length, 8);
assert.equal(new Set(preparationIds).size, 8);

assert.equal(requiredKeys.length, 38);
assert.equal(new Set(requiredKeys).size, 38);

for (const id of product.sectorIds) {
  assert.equal(getSector(id).id, id);
}

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");

  const bundle = i18n.getResourceBundle(
    language,
    "products",
  ).kontextai.project;

  const dictionary = Object.fromEntries(flatten(bundle));

  assert.deepEqual(
    Object.keys(dictionary).sort(),
    [...requiredKeys].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.scenarios).sort(),
    [...scenarioIds].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.preparation).sort(),
    [...preparationIds].sort(),
  );

  for (const key of requiredKeys) {
    const value = dictionary[key];

    assert.equal(typeof value, "string", key);
    assert.ok(value.trim().length > 0, key);
    assert.equal(t(`${prefix}.${key}`), value);
    assert.ok(!value.includes("\uFFFD"));
  }

  for (const id of scenarioIds) {
    assert.ok(
      bundle.scenarios[id].documents.trim(),
    );

    assert.ok(
      bundle.scenarios[id].objective.trim(),
    );
  }

  assert.equal(
    new Set(
      scenarioIds.map(
        (id) => bundle.scenarios[id].title,
      ),
    ).size,
    5,
  );

  for (const value of Object.values(dictionary)) {
    assert.ok(
      !/\d+(?:[.,]\d+)?\s*%/.test(value),
      "Unexpected numerical performance claim",
    );
  }
}

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).kontextai.project;

const en = i18n.getResourceBundle(
  "en",
  "products",
).kontextai.project;

assert.match(fr.preparationTitle, /num\u00e9risation/u);

assert.match(
  fr.preparation.condition.title,
  /\u00c9tat/u,
);

assert.match(
  fr.preparation.quality.title,
  /qualit\u00e9/u,
);

assert.match(
  fr.preparation.governance.description,
  /conservation/u,
);

assert.match(
  fr.note,
  /apr\u00e8s \u00e9valuation/u,
);

assert.match(en.note, /illustrative/i);
assert.match(en.note, /after assessing/i);

console.log("Four canonical sector scenarios: PASS");
console.log("Independent ongoing digitization scenario: PASS");
console.log("Five distinct documentary applications: PASS");
console.log("Eight project preparation dimensions: PASS");
console.log("Bilingual project content resolved: PASS");
console.log("Critical French accents: PASS");
console.log("Assessment-dependent project commitments: PASS");
console.log("No fabricated numerical performance claims: PASS");

const projectSource = fs.readFileSync(
  "src/pages/products/kontextai/KontextAIProject.jsx",
  "utf8",
);

const detailSource = fs.readFileSync(
  "src/pages/products/kontextai/KontextAIDetails.jsx",
  "utf8",
);

assert.ok(
  projectSource.includes(
    '[...product.sectorIds, "ongoing"]',
  ),
);

assert.ok(projectSource.includes("scenarioIds.map"));
assert.ok(projectSource.includes("preparationIds.map"));

assert.ok(projectSource.includes("<details"));
assert.ok(projectSource.includes("<summary"));
assert.ok(projectSource.includes("<dl"));
assert.ok(!/<main\b|<h1\b/.test(projectSource));

for (const id of preparationIds) {
  assert.ok(projectSource.includes(`"${id}"`));
}

for (const id of [
  "kontextai-scenarios",
  "kontextai-preparation",
]) {
  assert.ok(projectSource.includes(`id="${id}"`));
}

const objectivesPosition = detailSource.indexOf(
  "<DocumentaryObjectives",
);

const previewPosition = detailSource.indexOf(
  "<CaptureProjectPreview",
);

const projectPosition = detailSource.indexOf(
  "<KontextAIProject",
);

const complementarityPosition = detailSource.indexOf(
  'id="kontextai-complementarity"',
);

assert.ok(objectivesPosition >= 0);
assert.ok(previewPosition > objectivesPosition);
assert.ok(projectPosition > previewPosition);
assert.ok(complementarityPosition > projectPosition);

assert.ok(
  detailSource.includes(
    "getProductContactTarget(language, product.id)",
  ),
);

console.log("Native expandable scenario presentation: PASS");
console.log("Canonical product relationships reused: PASS");
console.log("Stable project section anchors: PASS");
console.log("Existing preview and complementarity preserved: PASS");
console.log("Assessment contact destination preserved: PASS");
console.log("New translation keys per language:", requiredKeys.length);

console.log("\nAll KontextAI project tests: PASS");


for (const file of [
  "src/assets/video/product-heroes/kontextai-hero.webp",
  "src/assets/images/products/capture-hub-processing.webp",
]) {
  assert.ok(fs.statSync(file).size > 0);
}

for (const fragment of [
  "processingImage",
  "src={processingImage}",
  "showImage={false}",
  "visualStepIds.map",
  "homepageMedia.illustration",
]) {
  assert.ok(detailSource.includes(fragment), fragment);
}

console.log("Capture Hub media assets: PASS");
console.log("Conceptual processing illustration: PASS");
console.log("Original processing stages retained: PASS");


{
  const objectivesStart = detailSource.indexOf(
    "function DocumentaryObjectives("
  );

  const objectivesEnd = detailSource.indexOf(
    "function CaptureProjectPreview("
  );

  assert.ok(objectivesStart >= 0);
  assert.ok(objectivesEnd > objectivesStart);

  const objectivesSource = detailSource.slice(
    objectivesStart,
    objectivesEnd
  );

  for (const fragment of [
    "<ol",
    "objectiveIds.map",
    "lg:grid-cols-3",
    "index < objectiveIds.length - 1",
    "objectives.",
    ".description",
  ]) {
    assert.ok(
      objectivesSource.includes(fragment),
      fragment
    );
  }

  assert.ok(detailSource.includes("src={processingImage}"));
  assert.ok(detailSource.includes("visualStepIds.map"));
  assert.ok(detailSource.includes("showImage={false}"));

  console.log("Connected documentary objectives: PASS");
  console.log("Existing processing illustration retained: PASS");
  console.log("Original documentary descriptions retained: PASS");
}


{
  const commercialKeys = {};

  for (const language of SUPPORTED_LANGUAGES) {
    const t = i18n.getFixedT(language, "products");

    const bundle = i18n.getResourceBundle(
      language,
      "products"
    ).kontextai;

    const content = bundle.commercial;
    const entries = flatten(content);

    assert.equal(entries.length, 16);
    assert.equal(Object.keys(content.pillars).length, 6);
    assert.equal(flatten(bundle.project).length, 38);
    assert.equal(Object.keys(bundle.benefits).length, 4);

    commercialKeys[language] = entries
      .map(([key]) => key)
      .sort();

    for (const [key, value] of entries) {
      assert.equal(t("kontextai.commercial." + key), value);
      assert.ok(value.trim().length > 0);
      assert.ok(!/\d+(?:[.,]\d+)?\s*%/.test(value));
    }
  }

  assert.deepEqual(commercialKeys.fr, commercialKeys.en);

  const french = i18n.getResourceBundle(
    "fr", "products"
  ).kontextai.commercial;

  const english = i18n.getResourceBundle(
    "en", "products"
  ).kontextai.commercial;

  assert.equal(
    french.pillars.integration.title,
    "Nous ne rempla\u00e7ons pas. Nous connectons."
  );

  assert.equal(
    english.pillars.integration.title,
    "We don't replace. We connect."
  );

  assert.match(english.pillars.integration.description, /optional/);
  assert.match(english.qualification, /assessment and validation/);
  assert.match(english.qualification, /is guaranteed/);

  const commercialSource = fs.readFileSync(
    "src/pages/products/kontextai/KontextAICommercial.jsx",
    "utf8"
  );

  for (const id of [
    "lifecycle", "quality", "sovereignty",
    "integration", "economics", "autonomy"
  ]) {
    assert.ok(commercialSource.includes('"' + id + '"'));
  }

  assert.ok(commercialSource.includes("pillarIds.map"));
  assert.ok(commercialSource.includes("qualification"));
  assert.ok(commercialSource.includes('href="#kontextai-preparation"'));
  assert.ok(projectSource.includes('id="kontextai-preparation"'));

  const commercialPosition = detailSource.indexOf(
    "<KontextAICommercial"
  );

  assert.ok(
    commercialPosition >
    detailSource.indexOf("<CaptureProjectPreview")
  );

  assert.ok(
    commercialPosition <
    detailSource.indexOf("<KontextAIProject")
  );

  console.log("Capture Hub commercial value: PASS");
  console.log("Six commercial differentiators: PASS");
  console.log("Independent integration positioning: PASS");
  console.log("Original project content preserved: PASS");
}

{
  const requiredLayoutFragments = [
  "[...product.sectorIds, \"ongoing\"]",
  "scenarioIds.map",
  "preparationIds.map",
  "<details",
  "<summary",
  "<dl",
  "<dt",
  "<dd",
  "${prefix}.scenarios.${id}.title",
  "${prefix}.scenarios.${id}.documents",
  "${prefix}.scenarios.${id}.objective",
  "${prefix}.preparation.${id}.title",
  "${prefix}.preparation.${id}.description",
  "${prefix}.note",
  "id=\"kontextai-scenarios\"",
  "id=\"kontextai-preparation\"",
  "open={index === 0}",
  "sm:grid-cols-2 xl:grid-cols-4"
];

  for (const fragment of requiredLayoutFragments) {
    assert.ok(projectSource.includes(fragment), fragment);
  }

  const commercialSource = fs.readFileSync(
    "src/pages/products/kontextai/KontextAICommercial.jsx",
    "utf8"
  );

  assert.ok(commercialSource.includes('href="#kontextai-preparation"'));
  assert.ok(projectSource.includes('id="kontextai-preparation"'));

  console.log("Compact documentary applications: PASS");
  console.log("Eight responsive preparation dimensions: PASS");
  console.log("Original project descriptions retained: PASS");
  console.log("Commercial assessment connection preserved: PASS");
}

{
  const previewSource = fs.readFileSync(
    "src/components/media/ProductPreview.jsx",
    "utf8"
  );

  assert.ok(previewSource.includes("integrated = false"));
  assert.ok(previewSource.includes("if (integrated && !showImage)"));
  assert.ok(previewSource.includes("<ProductMedia"));

  const integratedFragments = [
  "integrated",
  "showImage={false}",
  "src={processingImage}",
  "visualStepIds.map",
  "{t(`kontextai.visual.steps.${stepId}`)}",
  "homepageMedia.illustration",
  "t(\"kontextai.visual.title\")",
  "before:w-px",
  "from-[var(--bmc-navy)] to-transparent",
  "regional-pattern",
  "id=\"kontextai-project-preview\"",
  "<KontextAICommercial",
  "<KontextAIProject"
];

  for (const fragment of integratedFragments) {
    assert.ok(detailSource.includes(fragment), fragment);
  }

  console.log("Integrated processing journey: PASS");
  console.log("Original illustration and stage labels: PASS");
  console.log("Default shared preview preserved: PASS");
}

{
  const finishingContracts = [
  "<DocumentaryObjectives",
  "<CaptureProjectPreview",
  "<KontextAICommercial",
  "<KontextAIProject",
  "visualStepIds.map",
  "src={processingImage}",
  "integrated",
  "id=\"kontextai-complementarity\"",
  "t(\"catalogue.independentTitle\")",
  "t(\"kontextai.independence\")",
  "t(\"kontextai.journey.foundationDescription\")",
  "t(\"kontextai.commercial.pillars.integration.title\")",
  "t(\"kontextai.journey.knowledgeDescription\")",
  "getProductPath(language, \"govknowledge\")",
  "getProductContactTarget(language, product.id)",
  "t(\"kontextai.cta\")",
  "variant=\"secondary\""
];
  for (const fragment of finishingContracts) {
    assert.ok(detailSource.includes(fragment), fragment);
  }

  const closing = detailSource.slice(
    detailSource.indexOf('aria-labelledby="kontextai-contact-heading"')
  );
  assert.ok(closing.includes("regional-pattern"));
  assert.ok(closing.includes("py-8 text-white lg:py-12"));
  assert.ok(closing.includes('theme="dark"'));
  assert.ok(closing.includes('variant="secondary"'));

  console.log("Connected product complementarity: PASS");
  console.log("Existing system integration preserved: PASS");
  console.log("Independent GovKnowledge destination: PASS");
  console.log("Compact regional closing CTA: PASS");
}


{
  for (const language of SUPPORTED_LANGUAGES) {
    const t = i18n.getFixedT(language, "products");
    const bundle = i18n.getResourceBundle(language, "products").kontextai;
    const journey = bundle.journey;

    assert.equal(Object.keys(journey).length, 8);
    assert.equal(flatten(bundle.commercial).length, 16);
    assert.equal(flatten(bundle.project).length, 38);

    for (const [key, value] of Object.entries(journey)) {
      assert.ok(value.trim());
      assert.equal(t("kontextai.journey." + key), value);
    }
  }

  const section = detailSource.slice(
    detailSource.indexOf('id="kontextai-complementarity"'),
    detailSource.indexOf('aria-labelledby="kontextai-contact-heading"')
  );

  const sequence = [
    "kontextai.journey.captureLabel",
    "kontextai.journey.transition",
    "kontextai.journey.knowledgeLabel",
    "kontextai.journey.foundationTitle"
  ];

  let previous = -1;

  for (const fragment of sequence) {
    const position = section.indexOf(fragment);
    assert.ok(position > previous, fragment);
    previous = position;
  }

  assert.ok(section.includes('t("kontextai.independence")'));
  assert.ok(section.includes('getProductPath(language, "govknowledge")'));
  assert.ok(section.includes("kontextai.commercial.pillars.integration.title"));

  console.log("Natural product continuity: PASS");
  console.log("Shared institutional integration foundation: PASS");
  console.log("Independent product positioning preserved: PASS");
}

{
  const section = detailSource.slice(
    detailSource.indexOf('id="kontextai-complementarity"'),
    detailSource.indexOf('aria-labelledby="kontextai-contact-heading"')
  );
  const contracts = [
  "t(\"catalogue.independentTitle\")",
  "t(\"kontextai.independence\")",
  "t(\"kontextai.journey.title\")",
  "t(\"kontextai.journey.captureLabel\")",
  "t(\"kontextai.journey.captureDescription\")",
  "t(\"kontextai.journey.transition\")",
  "t(\"kontextai.journey.knowledgeLabel\")",
  "t(\"kontextai.journey.knowledgeDescription\")",
  "t(\"kontextai.journey.foundationTitle\")",
  "t(\"kontextai.journey.foundationDescription\")",
  "t(\"kontextai.commercial.pillars.integration.title\")",
  "getProductPath(language, \"govknowledge\")",
  "grid lg:grid-cols-2",
  "lg:border-b-0 lg:border-r",
  "rotate-90 lg:rotate-0",
  "regional-pattern",
  "overflow-hidden rounded-[var(--bmc-radius-xl)]"
];
  for (const fragment of contracts) {
    assert.ok(section.includes(fragment), fragment);
  }
  assert.ok(!section.includes("9rem_minmax"));
  assert.ok(!section.includes("M4 12H94"));
  console.log("Unified editorial product journey: PASS");
  console.log("Integrated institutional foundation: PASS");
  console.log("Responsive product progression: PASS");
}
