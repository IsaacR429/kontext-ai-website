import assert from "node:assert/strict";
import fs from "node:fs";

import { PRODUCT_CATALOGUE } from "../src/data/products.js";
import { getProductSections } from "../src/data/productSections.js";
import { getProductPath } from "../src/data/productNavigation.js";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

const read = (path) => fs.readFileSync(path, "utf8");
const base = "src/pages/products/";
const overview = read(`${base}ProductOverviewPage.jsx`);

const govDetails = read(
  `${base}govknowledge/GovKnowledgeDetails.jsx`,
);

const sourceByProduct = {
  govknowledge: [
    overview,
    govDetails,
    read(`${base}govknowledge/GovKnowledgeExperience.jsx`),
    read(`${base}govknowledge/GovKnowledgeEvaluation.jsx`),
  ].join("\n"),
  kontextai: [
    overview,
    read(`${base}kontextai/KontextAIDetails.jsx`),
    read(`${base}kontextai/KontextAIProject.jsx`),
  ].join("\n"),
};

const expectedCounts = {
  govknowledge: 8,
  kontextai: 7,
};

let verifiedTargets = 0;

for (const product of PRODUCT_CATALOGUE) {
  const sections = getProductSections(product.id);
  const anchors = sections.map((section) => section.anchor);

  assert.equal(sections.length, expectedCounts[product.id]);
  assert.ok(Object.isFrozen(sections));
  assert.equal(new Set(anchors).size, anchors.length);
  assert.equal(anchors[0], "product-page-heading");
  assert.ok(anchors.at(-1).endsWith("contact-heading"));

  for (const section of sections) {
    assert.ok(Object.isFrozen(section));

    const literal = `id="${section.anchor}"`;

    assert.equal(
      sourceByProduct[product.id].split(literal).length - 1,
      1,
      `Missing or duplicated anchor: ${section.anchor}`,
    );
  }

  for (const language of SUPPORTED_LANGUAGES) {
    const t = i18n.getFixedT(language, "products");

    const bundle = i18n.getResourceBundle(
      language,
      "products",
    ).pageNavigation;

    assert.equal(Object.keys(bundle).length, 12);

    for (const value of Object.values(bundle)) {
      assert.equal(typeof value, "string");
      assert.ok(value.trim());
    }

    assert.equal(t("pageNavigation.label"), bundle.label);

    for (const section of sections) {
      const label = t(section.labelKey);

      assert.notEqual(label, section.labelKey);
      assert.ok(label.trim());

      const target =
        `${getProductPath(language, product.id)}#${section.anchor}`;

      const url = new URL(target, "https://example.invalid");

      assert.equal(
        url.pathname,
        `/${language}/products/${product.slug}`,
      );

      assert.equal(url.hash, `#${section.anchor}`);
      verifiedTargets += 1;
    }
  }
}

assert.equal(verifiedTargets, 30);
assert.throws(() => getProductSections("unknown"));

const navigation = read(
  "src/components/sections/ProductSectionNavigation.jsx",
);

assert.ok(navigation.includes("<nav"));
assert.ok(navigation.includes('aria-label={t("pageNavigation.label")}'));
assert.ok(navigation.includes("flex-wrap"));
assert.ok(navigation.includes("min-h-11"));
assert.ok(navigation.includes("getProductSections(product.id)"));
assert.ok(navigation.includes("getProductPath(language, product.id)"));
assert.ok(navigation.includes("hash: `#${section.anchor}`"));

assert.ok(
  overview.indexOf("<ProductSectionNavigation") <
    overview.indexOf('aria-labelledby="product-benefits-heading"'),
);

const orderedComponents = [
  "<InstitutionalContext",
  "<DemonstrationPreview",
  "<GovKnowledgeExperience",
  "<GovKnowledgeEvaluation",
  "<GovKnowledgeVision",
];

let previous = -1;

for (const name of orderedComponents) {
  const position = govDetails.indexOf(name);
  assert.ok(position > previous, name);
  previous = position;
}

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).pageNavigation;

assert.match(fr.overview, /Pr\u00e9sentation/u);
assert.match(fr.preview, /Aper\u00e7u/u);
assert.match(fr.evaluation, /\u00c9valuation/u);

console.log("Canonical product section registry: PASS");
console.log("Fifteen unique page navigation destinations: PASS");
console.log("Thirty localized section destinations: PASS");
console.log("Bilingual navigation labels: PASS");
console.log("Responsive wrapping and accessible navigation: PASS");
console.log("Earlier demonstration placement: PASS");
console.log("Existing experience, evaluation and vision retained: PASS");
console.log("All product section navigation tests: PASS");
