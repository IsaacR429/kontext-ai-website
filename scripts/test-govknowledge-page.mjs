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

import {
  getProductPath,
  getProductContactTarget,
} from "../src/data/productNavigation.js";

await i18nReady;

const product = getProduct("govknowledge");

assert.equal(product.featured, true);
assert.equal(product.logoName, "govknowledge-logo.png");
assert.equal(product.imageName, "govknowledge-dashboard.webp");

assert.equal(GOVKNOWLEDGE_VISION_STAGES.length, 4);

assert.equal(
  GOVKNOWLEDGE_VISION_STAGES.filter(
    (stage) => stage.status === "foundation",
  ).length,
  1,
);

console.log("Flagship branding and product vision preserved: PASS");

const requiredKeys = [
  "title",
  "description",
  "challengeTitle",
  "challenge",
  "adaptabilityTitle",
  "adaptability",
  "previewTitle",
  "previewDescription",
  "closingTitle",
  "closingDescription",
];

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = i18n.getResourceBundle(
    language,
    "products",
  ).govknowledge.detailPage;

  const t = i18n.getFixedT(language, "products");

  assert.deepEqual(
    Object.keys(dictionary).sort(),
    [...requiredKeys].sort(),
  );

  for (const key of requiredKeys) {
    const value = dictionary[key];

    assert.equal(typeof value, "string", key);
    assert.ok(value.trim().length > 0, key);

    assert.equal(
      t(`govknowledge.detailPage.${key}`),
      value,
    );
  }

  assert.equal(
    getProductPath(language, product.id),
    `/${language}/products/govknowledge`,
  );

  assert.deepEqual(
    getProductContactTarget(language, product.id),
    {
      pathname: `/${language}/contact`,
      search: "?interest=govknowledge&intent=demo",
    },
  );
}

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).govknowledge.detailPage;

assert.match(fr.title, /pens\u00e9e/u);
assert.match(fr.challenge, /proc\u00e9dures/u);
assert.match(fr.adaptability, /con\u00e7u/u);
assert.match(fr.previewDescription, /d\u00e9monstration/u);

console.log("GovKnowledge detail dictionary parity: PASS");
console.log("Bilingual public content resolution: PASS");
console.log("Critical French accents: PASS");
console.log("Localized product and demonstration paths: PASS");

const overviewSource = fs.readFileSync(
  "src/pages/products/ProductOverviewPage.jsx",
  "utf8",
);

const detailSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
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

assert.ok(
  overviewSource.includes(
    "PRODUCT_DETAIL_SECTIONS[product.id]",
  ),
);

assert.ok(overviewSource.includes("<ProductDetails"));
assert.ok(overviewSource.includes("<ProductBrand product={product} />"));

assert.ok(
  detailSource.includes("<GovKnowledgeVision />"),
);

assert.ok(detailSource.includes("<ProductPreview"));

assert.ok(
  detailSource.includes(
    "getProductContactTarget(language, product.id)",
  ),
);

assert.ok(previewSource.includes("<ProductMedia"));
assert.ok(previewSource.includes("product.imageName"));
assert.ok(previewSource.includes("assets/images/products/"));

assert.ok(!/<main\b|<h1\b/.test(detailSource));

assert.equal(
  [...overviewSource.matchAll(/<h1\b/g)].length,
  1,
);

console.log("Shared product overview preserved: PASS");
console.log("Extensible product detail composition: PASS");
console.log("Existing vision component reused: PASS");
console.log("Reusable product media preview: PASS");
console.log("Existing screenshot location preserved: PASS");
console.log("Single primary heading configuration: PASS");
console.log("New GovKnowledge translation keys:", requiredKeys.length);

console.log("\nAll GovKnowledge page tests: PASS");


{
  const overview = fs.readFileSync(
    "src/pages/products/ProductOverviewPage.jsx",
    "utf8",
  );

  const media = fs.readFileSync(
    "src/components/media/ProductHeroMedia.jsx",
    "utf8",
  );

  const details = fs.readFileSync(
    "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
    "utf8",
  );

  const preview = fs.readFileSync(
    "src/components/media/ProductPreview.jsx",
    "utf8",
  );

  assert.ok(
    overview.includes('const hasConceptHero = product.id === "govknowledge" || product.id === "kontextai"')
  );

  assert.ok(overview.includes("<ProductHeroMedia"));
  assert.ok(overview.includes("hasConceptHero &&"));
  assert.ok(media.includes("<BackgroundMedia"));
  assert.ok(media.includes("homepageMedia.illustration"));

  assert.ok(details.includes("showImage={false}"));
  assert.ok(preview.includes("showImage = true"));
  assert.ok(preview.includes("showImage ? productImages"));

  for (const extension of ["mp4", "webp"]) {
    const asset =
      "src/assets/video/product-heroes/govknowledge-hero." +
      extension;

    assert.ok(fs.existsSync(asset), asset);
    assert.ok(fs.statSync(asset).size > 0, asset);
  }

  console.log("Conceptual hero isolation: PASS");
  console.log("Shared background media reused: PASS");
  console.log("GovKnowledge screenshot protection: PASS");
  console.log("Other product preview behavior preserved: PASS");
}


{
  const sharedOverview = fs.readFileSync(
    "src/pages/products/ProductOverviewPage.jsx",
    "utf8"
  );

  const sharedHero = fs.readFileSync(
    "src/components/media/ProductHeroMedia.jsx",
    "utf8"
  );

  assert.ok(
    sharedOverview.includes(
      'product.id === "govknowledge" || product.id === "kontextai"'
    )
  );

  assert.ok(
    sharedOverview.includes(
      'style={product.id === "govknowledge"'
    )
  );

  assert.ok(
    sharedOverview.includes(
      "sm:grid-cols-2 xl:grid-cols-4"
    )
  );

  assert.ok(
    sharedOverview.includes(
      'product.commercialStatus === "proposed"'
    )
  );

  assert.ok(sharedHero.includes("BackgroundMedia"));
  assert.ok(sharedHero.includes("posterSource={posterSource}"));
  assert.ok(sharedHero.includes("videoSource={videoSource}"));
  assert.ok(sharedHero.includes("control ? ("));
  assert.ok(sharedHero.includes("homepageMedia.illustration"));

  assert.ok(
    fs.statSync(
      "src/assets/video/product-heroes/kontextai-hero.webp"
    ).size > 0
  );

  console.log("Shared product hero extension: PASS");
  console.log("GovKnowledge logo sizing preserved: PASS");
  console.log("Capture Hub static hero configured: PASS");
  console.log("Compact shared product benefits: PASS");
  console.log("Proposed commercial status preserved: PASS");
}
