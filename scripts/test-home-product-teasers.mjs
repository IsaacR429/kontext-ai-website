import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  PRODUCT_CATALOGUE,
} from "../src/data/products.js";

import {
  getProductPath,
  getProductContactTarget,
} from "../src/data/productNavigation.js";

await i18nReady;

const productIds = PRODUCT_CATALOGUE.map(
  (product) => product.id,
);

const highlightIds = [
  "first",
  "second",
  "third",
];

const expectedIntents = {
  govknowledge: "demo",
  kontextai: "assessment",
};

const visualSteps = {
  govknowledge: ["documents", "questions", "answers"],
  kontextai: ["capture", "structure", "delivery"],
};

let verifiedContactTargets = 0;
let verifiedProductTargets = 0;

for (const language of SUPPORTED_LANGUAGES) {
  const bundle = i18n.getResourceBundle(
    language,
    "products",
  );

  const t = i18n.getFixedT(language, "products");

  assert.deepEqual(
    Object.keys(bundle.homepage).sort(),
    [...productIds].sort(),
  );

  let checkedKeys = 0;

  for (const product of PRODUCT_CATALOGUE) {
    const summary = bundle.homepage[product.id];

    assert.deepEqual(
      Object.keys(summary).sort(),
      ["description", "headline", "highlights"],
    );

    assert.deepEqual(
      Object.keys(summary.highlights).sort(),
      [...highlightIds].sort(),
    );

    const values = {
      headline: summary.headline,
      description: summary.description,
      ...Object.fromEntries(
        highlightIds.map((id) => [
          `highlights.${id}`,
          summary.highlights[id],
        ]),
      ),
    };

    for (const [key, value] of Object.entries(values)) {
      assert.equal(typeof value, "string");
      assert.ok(value.trim().length > 0);

      assert.equal(
        t(`homepage.${product.id}.${key}`),
        value,
      );

      checkedKeys += 1;
    }

    assert.ok(
      summary.description.trim().split(/\s+/u).length <= 40,
      `Homepage description too long: ${language}/${product.id}`,
    );

    for (const value of Object.values(summary.highlights)) {
      assert.ok(value.trim().split(/\s+/u).length <= 3);
    }

    assert.equal(
      new Set(Object.values(summary.highlights)).size,
      3,
    );

    assert.equal(
      getProductPath(language, product.id),
      `/${language}/products/${product.slug}`,
    );

    verifiedProductTargets += 1;

    assert.deepEqual(
      getProductContactTarget(language, product.id),
      {
        pathname: `/${language}/contact`,
        search:
          `?interest=${product.id}&intent=${expectedIntents[product.id]}`,
      },
    );

    verifiedContactTargets += 1;

    for (const stepId of visualSteps[product.id]) {
      assert.ok(
        bundle[product.translationKey].visual.steps[stepId].trim(),
      );
    }

    assert.ok(
      t("catalogue.details", {
        product: product.name,
      }).includes(product.name),
    );
  }

  assert.equal(checkedKeys, 10);

  assert.equal(
    Object.keys(bundle.govknowledge.vision.stages).length,
    4,
  );

  assert.equal(
    Object.keys(bundle.govknowledge.experience.cases).length,
    4,
  );

  assert.equal(
    Object.keys(bundle.govknowledge.evaluation.measurements).length,
    6,
  );

  assert.equal(
    Object.keys(bundle.kontextai.project.scenarios).length,
    5,
  );

  assert.equal(
    Object.keys(bundle.kontextai.project.preparation).length,
    8,
  );
}

assert.equal(verifiedProductTargets, 4);
assert.equal(verifiedContactTargets, 4);

console.log("Two concise bilingual product summaries: PASS");
console.log("Three highlights per product: PASS");
console.log("Homepage description length constraints: PASS");
console.log("Existing detailed product content retained: PASS");
console.log("Four localized dedicated product targets: PASS");
console.log("Four localized contact targets: PASS");

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).homepage;

assert.match(
  fr.govknowledge.headline,
  /intelligence institutionnelle/u,
);

assert.match(
  fr.govknowledge.highlights.third,
  /Gouvernance/u,
);

assert.match(
  fr.kontextai.highlights.first,
  /Num\u00e9risation/u,
);

assert.match(
  fr.kontextai.highlights.third,
  /Contr\u00f4le qualit\u00e9/u,
);

console.log("Critical French accents: PASS");

const source = fs.readFileSync(
  "src/pages/home/sections/HomeProductTeaser.jsx",
  "utf8",
);

const govSource = fs.readFileSync(
  "src/pages/home/sections/GovKnowledgeSection.jsx",
  "utf8",
);

const kontextSource = fs.readFileSync(
  "src/pages/home/sections/KontextAISection.jsx",
  "utf8",
);

const govDetailSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
  "utf8",
);

const kontextDetailSource = fs.readFileSync(
  "src/pages/products/kontextai/KontextAIDetails.jsx",
  "utf8",
);

const previewSource = fs.readFileSync(
  "src/components/media/ProductPreview.jsx",
  "utf8",
);

const homeSource = fs.readFileSync(
  "src/pages/home/HomePage.jsx",
  "utf8",
);

assert.ok(
  govSource.includes('id="govknowledge"'),
);

assert.ok(
  kontextSource.includes('id="kontextai"'),
);

assert.ok(
  govSource.includes('aria-labelledby="govknowledge-heading"'),
);

assert.ok(
  kontextSource.includes('aria-labelledby="kontextai-heading"'),
);

for (const section of [govSource, kontextSource]) {
  assert.ok(section.includes("<HomeProductTeaser"));
  assert.ok(!section.includes("product.benefitIds.map"));
  assert.ok(!section.includes("GovKnowledgeVision"));
}

assert.ok(
  govDetailSource.includes("<GovKnowledgeVision />"),
);

assert.ok(
  govDetailSource.includes("<GovKnowledgeExperience"),
);

assert.ok(
  govDetailSource.includes("<GovKnowledgeEvaluation"),
);

assert.ok(
  kontextDetailSource.includes("<KontextAIProject"),
);

assert.ok(
  !source.includes("GovKnowledgeVision"),
);

assert.ok(
  !source.includes("product.benefitIds.map"),
);

assert.ok(
  !source.includes("kontextai.independence"),
);

assert.ok(
  source.includes("highlightIds.map"),
);

assert.ok(
  source.includes("<ProductBrand product={product} />"),
);

const bandSource = fs.readFileSync(
  "src/components/media/ProductVideoBand.jsx",
  "utf8",
);

assert.ok(source.includes("<ProductVideoBand"));
assert.ok(bandSource.includes("<ProductPreview"));
assert.ok(bandSource.includes("IntersectionObserver"));
assert.ok(bandSource.includes("useReducedMotion"));

assert.ok(
  source.includes("getProductPath(language, product.id)"),
);

assert.ok(
  source.includes("getProductContactTarget(language, product.id)"),
);

assert.ok(
  source.includes('product.commercialStatus === "proposed"'),
);

assert.ok(
  source.includes("id={`${product.id}-heading`}"),
);

assert.ok(
  previewSource.includes("product.imageName"),
);

assert.ok(
  previewSource.includes("<ProductMedia"),
);

assert.ok(
  homeSource.indexOf("<GovKnowledgeSection />") <
    homeSource.indexOf("<KontextAISection />"),
);

console.log("Shared homepage teaser composition: PASS");
console.log("Existing product anchors preserved: PASS");
console.log("Existing product media handling reused: PASS");
console.log("Detailed vision reserved for dedicated page: PASS");
console.log("Detailed benefit repetition removed: PASS");
console.log("Proposed commercial status preserved: PASS");
console.log("Direct product navigation configured: PASS");
console.log("Homepage section order preserved: PASS");

console.log("New homepage product translation keys per language: 10");

console.log("\nAll homepage product teaser tests: PASS");


assert.ok(homeSource.includes("lg:grid-cols-2"));
assert.ok(homeSource.includes("initiative.translationKey}.independence"));
assert.ok(bandSource.includes("compact"));
assert.ok(previewSource.includes("compact = false"));
assert.ok(previewSource.includes("min-h-[130px]"));
assert.ok(previewSource.includes("min-h-[340px]"));
assert.ok(govSource.includes("bg-white"));
assert.ok(kontextSource.includes("bg-white"));

console.log("Compact two-column product portfolio: PASS");
console.log("Independent and complementary solutions: PASS");
console.log("Dedicated page preview dimensions preserved: PASS");


assert.match(
  fr.govknowledge.description,
  /intelligence artificielle/u
);

assert.match(
  fr.govknowledge.description,
  /sources/u
);

assert.match(
  fr.govknowledge.description,
  /droits d.accès/u
);

assert.match(
  fr.kontextai.description,
  /numérisation/u
);

assert.equal(
  fr.kontextai.highlights.second,
  "Classement"
);

console.log("Clear GovKnowledge positioning: PASS");
console.log("Document access permissions: PASS");
console.log("Capture Hub digitization positioning: PASS");


assert.ok(
  source.includes("homepageMedia.examples.")
);

assert.ok(
  source.includes("homepageMedia.concepts.")
);

assert.ok(
  bandSource.includes(
    "visualPrefix ?? product.translationKey"
  )
);

for (const language of ["fr", "en"]) {
  const productDictionary = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" +
      language +
      "/products.json",
      "utf8"
    )
  );

  const media = productDictionary.homepageMedia;

  assert.ok(media.illustration);

  for (const id of ["govknowledge", "kontextai"]) {
    const example = media.examples[id];
    const visual = media.concepts[id].visual;

    assert.ok(example.label.trim().length > 0);
    assert.ok(example.text.trim().length > 0);
    assert.ok(visual.title.trim().length > 0);

    assert.deepEqual(
      Object.keys(visual.steps).sort(),
      id === "govknowledge"
        ? ["answers", "documents", "questions"]
        : ["capture", "delivery", "structure"]
    );

    for (const step of Object.values(visual.steps)) {
      assert.ok(step.trim().length > 0);
    }
  }

  assert.ok(
    media.examples.govknowledge.text.endsWith("?")
  );

  assert.ok(
    productDictionary.kontextai.status.trim().length > 0
  );
}

console.log("Homepage practical examples: PASS");
console.log("Six simplified visual steps: PASS");
console.log("Shared product fallback: PASS");
console.log("Commercial status retained: PASS");
