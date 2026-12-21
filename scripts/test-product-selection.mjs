import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  getInitiative,
  getInitiativeProducts,
  getProductInitiative,
} from "../src/data/initiatives.js";

import { SECTOR_CATALOGUE } from "../src/data/sectors.js";

import {
  getProductPath,
  getProductContactTarget,
} from "../src/data/productNavigation.js";

await i18nReady;

const initiative = getInitiative("kontextai");
const products = getInitiativeProducts(initiative.id);

const comparisonIds = [
  "startingPoint",
  "objective",
  "engagement",
];

const requiredProductKeys = [
  "question",
  ...comparisonIds,
];

let verifiedSectorTargets = 0;

assert.equal(products.length, 2);

for (const language of SUPPORTED_LANGUAGES) {
  const bundle = i18n.getResourceBundle(
    language,
    "products",
  );

  const t = i18n.getFixedT(language, "products");

  const comparison = bundle.comparison;

  assert.deepEqual(
    Object.keys(comparison).sort(),
    ["govknowledge", "kontextai", "labels"],
  );

  assert.deepEqual(
    Object.keys(comparison.labels).sort(),
    [...comparisonIds].sort(),
  );

  let checkedValues = 0;

  for (const id of comparisonIds) {
    const value = comparison.labels[id];

    assert.equal(typeof value, "string");
    assert.ok(value.trim());
    assert.equal(t(`comparison.labels.${id}`), value);

    checkedValues += 1;
  }

  for (const product of products) {
    const content = comparison[product.id];

    assert.deepEqual(
      Object.keys(content).sort(),
      [...requiredProductKeys].sort(),
    );

    for (const key of requiredProductKeys) {
      const value = content[key];

      assert.equal(typeof value, "string");
      assert.ok(value.trim());

      assert.equal(
        t(`comparison.${product.id}.${key}`),
        value,
      );

      checkedValues += 1;
    }

    assert.ok(content.question.endsWith("?"));

    assert.notEqual(
      content.question,
      bundle[product.translationKey].headline,
    );

    assert.equal(
      getProductInitiative(product.id),
      initiative,
    );

    assert.ok(
      t(`${initiative.translationKey}.membershipLabel`)
        .includes("KONTEXT AI"),
    );

    assert.deepEqual(
      getProductContactTarget(language, product.id),
      {
        pathname: `/${language}/contact`,
        search:
          `?interest=${product.id}&intent=${
            product.id === "govknowledge"
              ? "demo"
              : "assessment"
          }`,
      },
    );
  }

  assert.equal(checkedValues, 11);

  assert.notEqual(
    comparison.govknowledge.objective,
    comparison.kontextai.objective,
  );

  assert.notEqual(
    comparison.govknowledge.engagement,
    comparison.kontextai.engagement,
  );

  for (const sector of SECTOR_CATALOGUE) {
    for (const product of products) {
      if (!product.sectorIds.includes(sector.id)) {
        continue;
      }

      assert.equal(
        getProductPath(language, product.id),
        `/${language}/products/${product.slug}`,
      );

      verifiedSectorTargets += 1;
    }
  }
}

assert.equal(verifiedSectorTargets, 16);

const read = (path) => fs.readFileSync(path, "utf8");

const catalogue = read(
  "src/pages/products/ProductsPage.jsx",
);

const overview = read(
  "src/pages/products/ProductOverviewPage.jsx",
);

const sectors = read(
  "src/pages/sectors/SectorsPage.jsx",
);

const intro = read(
  "src/components/sections/InitiativeIntro.jsx",
);

const router = read("src/app/router.jsx");

assert.ok(catalogue.includes("comparisonIds.map"));
assert.ok(catalogue.includes("initiativeProducts.map"));

assert.ok(
  catalogue.includes(
    't(`${initiative.translationKey}.independence`)',
  ),
);

assert.ok(
  !catalogue.includes('t(`${prefix}.description`)'),
);

assert.ok(
  catalogue.includes(
    'product.commercialStatus === "proposed"',
  ),
);

assert.ok(
  overview.includes("getProductInitiative(product.id)"),
);

assert.ok(
  overview.includes(
    't(`${initiative.translationKey}.membershipLabel`)',
  ),
);

assert.ok(
  overview.includes('hash: `#initiative-${initiative.id}`'),
);

assert.ok(
  intro.includes('id={`initiative-${initiative.id}`}'),
);

assert.ok(
  overview.includes("getProductContactTarget(language, product.id)"),
);

assert.ok(
  sectors.includes("getProductPath(language, product.id)"),
);

assert.ok(
  !sectors.includes('hash: `#${product.id}`'),
);

assert.ok(
  sectors.includes("product.sectorIds.includes(sector.id)"),
);

assert.ok(
  sectors.includes("#expertise-${capability.id}"),
);

assert.ok(router.includes("PRODUCT_CATALOGUE.map"));

console.log("Distinct customer selection criteria: PASS");
console.log("Bilingual selection content: PASS");
console.log("Initiative-level complementarity: PASS");
console.log("Product-to-initiative affiliation: PASS");
console.log("Initiative anchor navigation configured: PASS");
console.log("Independent commercial engagement preserved: PASS");
console.log("Sixteen localized sector-product targets: PASS");
console.log("Existing expertise navigation preserved: PASS");
console.log("Complete product routing preserved: PASS");
console.log("New translation keys per language: 11");

console.log("\nAll product selection tests: PASS");
