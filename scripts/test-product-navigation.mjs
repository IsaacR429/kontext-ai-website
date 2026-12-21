import assert from "node:assert/strict";
import fs from "node:fs";
import { matchRoutes } from "react-router-dom";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  PRODUCT_CATALOGUE,
  getProduct,
} from "../src/data/products.js";

import {
  getProductRoutePath,
  getProductPath,
  getProductContactTarget,
} from "../src/data/productNavigation.js";

import {
  getLanguageSwitchTarget,
} from "../src/i18n/routing.js";

import {
  SITE_PAGES,
  getPagePath,
} from "../src/data/navigation.js";

await i18nReady;

assert.equal(PRODUCT_CATALOGUE.length, 2);
assert.equal(SITE_PAGES.length, 7);

assert.equal(
  getProduct("govknowledge").featured,
  true,
);

assert.equal(
  getProduct("kontextai").commercialStatus,
  "proposed",
);

const expectedIntents = {
  govknowledge: "demo",
  kontextai: "assessment",
};

const requiredCatalogueKeys = [
  "title",
  "description",
  "details",
  "independentTitle",
  "backToCatalogue",
  "benefitsLabel",
];

const relativePaths = PRODUCT_CATALOGUE.map(
  (product) => getProductRoutePath(product.id),
);

assert.deepEqual(relativePaths, [
  "products/govknowledge",
  "products/kontextai",
]);

assert.equal(
  new Set(relativePaths).size,
  PRODUCT_CATALOGUE.length,
);

const routeModel = [
  {
    path: "/:language",
    children: [
      {
        path: "products",
        id: "catalogue",
      },
      ...PRODUCT_CATALOGUE.map((product) => ({
        path: getProductRoutePath(product.id),
        id: product.id,
      })),
      {
        path: "*",
        id: "not-found",
      },
    ],
  },
];

let verifiedPaths = 0;

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");
  const bundle = i18n.getResourceBundle(language, "products");

  assert.deepEqual(
    Object.keys(bundle.catalogue).sort(),
    [...requiredCatalogueKeys].sort(),
  );

  for (const key of requiredCatalogueKeys) {
    const value = bundle.catalogue[key];

    assert.equal(typeof value, "string");
    assert.ok(value.trim().length > 0);
  }

  const cataloguePath = getPagePath(language, "products");

  assert.equal(
    cataloguePath,
    `/${language}/products`,
  );

  assert.equal(
    matchRoutes(routeModel, cataloguePath).at(-1).route.id,
    "catalogue",
  );

  verifiedPaths += 1;

  for (const product of PRODUCT_CATALOGUE) {
    const path = getProductPath(language, product.id);

    assert.equal(
      path,
      `/${language}/products/${product.slug}`,
    );

    assert.equal(
      matchRoutes(routeModel, path).at(-1).route.id,
      product.id,
    );

    verifiedPaths += 1;

    const target = getProductContactTarget(
      language,
      product.id,
    );

    assert.deepEqual(target, {
      pathname: `/${language}/contact`,
      search: `?interest=${product.id}&intent=${expectedIntents[product.id]}`,
    });

    const nextLanguage = language === "fr" ? "en" : "fr";

    const switched = getLanguageSwitchTarget(
      {
        pathname: path,
        search: "?source=catalogue",
        hash: "#product-benefits-heading",
      },
      nextLanguage,
    );

    assert.equal(
      switched.pathname,
      getProductPath(nextLanguage, product.id),
    );

    assert.equal(switched.search, "?source=catalogue");
    assert.equal(switched.hash, "#product-benefits-heading");

    const detailsLabel = t("catalogue.details", {
      product: product.name,
    });

    assert.ok(detailsLabel.includes(product.name));
    assert.ok(!detailsLabel.includes("{{product}}"));

    for (const key of ["headline", "description"]) {
      const fullKey = `${product.translationKey}.${key}`;

      assert.notEqual(t(fullKey), fullKey);
      assert.ok(t(fullKey).trim());
    }

    for (const benefitId of product.benefitIds) {
      for (const key of ["title", "description"]) {
        const fullKey =
          `${product.translationKey}.benefits.${benefitId}.${key}`;

        assert.notEqual(t(fullKey), fullKey);
        assert.ok(t(fullKey).trim());
      }
    }
  }

  assert.equal(
    matchRoutes(
      routeModel,
      `/${language}/products/unknown`,
    ).at(-1).route.id,
    "not-found",
  );
}

assert.equal(verifiedPaths, 6);

assert.throws(() => getProductRoutePath("unknown"));
assert.throws(() => getProductPath("es", "govknowledge"));

assert.throws(() =>
  getProductContactTarget("fr", "unknown"),
);

assert.throws(() =>
  getProductContactTarget("es", "govknowledge"),
);

console.log("Existing seven-page navigation preserved: PASS");
console.log("Two canonical product routes: PASS");
console.log("Six localized catalogue and product paths: PASS");
console.log("Product route-model matching: PASS");
console.log("Unknown product route fallback model: PASS");
console.log("Product contact intents: PASS");
console.log("Language switching across nested product paths: PASS");
console.log("Localized product link interpolation: PASS");
console.log("Invalid navigation inputs rejected: PASS");

const fr = i18n.getResourceBundle("fr", "products");

assert.match(
  fr.catalogue.title,
  /\u00e0 l'intelligence institutionnelle/u,
);

assert.match(
  fr.catalogue.independentTitle,
  /ind\u00e9pendantes/u,
);

assert.match(
  fr.catalogue.description,
  /num\u00e9rique/u,
);

console.log("Critical French catalogue accents: PASS");

const routerSource = fs.readFileSync(
  "src/app/router.jsx",
  "utf8",
);

const catalogueSource = fs.readFileSync(
  "src/pages/products/ProductsPage.jsx",
  "utf8",
);

const overviewSource = fs.readFileSync(
  "src/pages/products/ProductOverviewPage.jsx",
  "utf8",
);

assert.match(routerSource, /products:\s*loadProductsPage/);

assert.ok(
  routerSource.includes("PRODUCT_CATALOGUE.map"),
);

assert.ok(
  routerSource.includes("getProductRoutePath(product.id)"),
);

assert.ok(
  routerSource.includes(
    "<ProductOverviewPage productId={product.id} />",
  ),
);

assert.ok(
  catalogueSource.includes("initiativeProducts.map"),
);

assert.ok(
  catalogueSource.includes(
    "getProductPath(language, product.id)",
  ),
);

assert.ok(
  catalogueSource.includes(
    't(`${initiative.translationKey}.independence`)',
  ),
);

for (const source of [catalogueSource, overviewSource]) {
  assert.ok(
    source.includes("<ProductBrand product={product} />"),
  );

  assert.ok(
    source.includes('product.commercialStatus === "proposed"'),
  );

  assert.ok(!/<main\b/.test(source));
}

assert.ok(
  overviewSource.includes(
    "getProductContactTarget(language, product.id)",
  ),
);

assert.equal(
  [...overviewSource.matchAll(/<h1\b/g)].length,
  1,
);

console.log("Product catalogue route configured: PASS");
console.log("Initial product detail routes configured: PASS");
console.log("Existing product branding reused: PASS");
console.log("KontextAI proposed status preserved: PASS");
console.log("Existing public benefit content reused: PASS");
console.log("Shared contact target contract: PASS");
console.log("Independent and complementary positioning: PASS");
console.log("New catalogue translation keys:", requiredCatalogueKeys.length);

console.log("\nAll product navigation tests: PASS");

assert.ok(catalogueSource.includes("<ProductVideoBand"));
assert.ok(catalogueSource.includes("<ProductConcept"));
assert.ok(catalogueSource.includes("lg:grid-cols-2"));

console.log("Shared catalogue product media: PASS");
