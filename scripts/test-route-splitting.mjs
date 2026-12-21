import assert from "node:assert/strict";
import fs from "node:fs";

const source = fs.readFileSync("src/app/router.jsx", "utf8");

const routes = {
  expertise: "ExpertisePage",
  sectors: "SectorsPage",
  products: "ProductsPage",
  approach: "ApproachPage",
  about: "AboutPage",
  contact: "ContactPage",
};

for (const [id, name] of Object.entries(routes)) {
  assert.ok(source.includes(`${id}: load${name}`));

  assert.ok(
    source.includes(
      `import("../pages/${id}/${name}.jsx").then(asRouteComponent)`,
    ),
  );

  assert.ok(
    !source.includes(`import ${name} from`),
  );
}

assert.ok(source.includes('import HomePage from'));
assert.ok(source.includes("lazy: loadPage"));
assert.ok(source.includes("lazy: async () =>"));
assert.ok(source.includes("return { Component: module.default }"));
assert.ok(source.includes("return { Component: ProductRoute }"));

assert.ok(
  source.includes(
    'import("../pages/products/ProductOverviewPage.jsx")',
  ),
);

assert.ok(!source.includes("import ProductOverviewPage from"));
assert.ok(source.includes("PRODUCT_CATALOGUE.map"));
assert.ok(source.includes("getProductRoutePath(product.id)"));
assert.ok(source.includes("productId={product.id}"));
assert.ok(source.includes("hydrateFallbackElement"));
const fallbackSource = fs.readFileSync(
  "src/components/layout/InitialRouteFallback.jsx",
  "utf8",
);

assert.ok(source.includes("import InitialRouteFallback from"));
assert.ok(source.includes("<InitialRouteFallback />"));
assert.ok(!source.includes("function InitialRouteFallback()"));

assert.ok(
  fallbackSource.includes("export default function InitialRouteFallback()"),
);
assert.ok(fallbackSource.includes("motion-safe:animate-spin"));
assert.ok(fallbackSource.includes('role="progressbar"'));
assert.ok(source.includes("<LocalizedNotFound />"));

console.log("Six lazy main-page loaders: PASS");
console.log("Lazy product detail routes: PASS");
console.log("Eager homepage and initial loading fallback: PASS");
console.log("Existing product and fallback destinations: PASS");
console.log("All route splitting source tests: PASS");
