import fs from "node:fs";
import assert from "node:assert/strict";

const router = fs.readFileSync(
  "src/app/router.jsx",
  "utf8"
);

const recovery = fs.readFileSync(
  "src/pages/errors/RouteRecovery.jsx",
  "utf8"
);

assert.ok(
  router.includes(
    'import RouteRecovery from "../pages/errors/RouteRecovery.jsx";'
  )
);

assert.equal(
  router.split("errorElement: <RouteRecovery />,").length - 1,
  2
);

assert.ok(router.includes("loader: loadRouteLanguage"));
assert.ok(router.includes("PRODUCT_CATALOGUE.map"));
assert.ok(router.includes("SITE_PAGES"));

assert.ok(
  router.includes(
    'import("../pages/products/ProductOverviewPage.jsx")'
  )
);

assert.ok(recovery.includes("Réessayer"));
assert.ok(recovery.includes("Try again"));
assert.ok(recovery.includes("Retour à l’accueil"));
assert.ok(recovery.includes("Back to home"));

assert.ok(recovery.includes("window.location.reload()"));
assert.ok(recovery.includes('lang={language}'));
assert.ok(recovery.includes('type="button"'));
assert.ok(recovery.includes("focus-visible:"));
assert.ok(recovery.includes("KONTEXT AI"));

assert.ok(!recovery.includes("useRouteError"));
assert.ok(!recovery.includes("error.message"));
assert.ok(!recovery.includes(".stack"));
assert.ok(!recovery.includes("setTimeout"));
assert.ok(!recovery.includes("setInterval"));
assert.ok(!recovery.includes("dangerouslySetInnerHTML"));

console.log("Route recovery regression: PASS");
