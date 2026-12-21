import assert from "node:assert/strict";
import fs from "node:fs";

const namespaces = [
  "home",
  "expertise",
  "sectors",
  "products",
  "approach",
  "about",
  "contact",
];

globalThis.window = {};

const {
  default: i18n,
  i18nReady,
  ensureEnglishResources,
  loadRouteLanguage,
} = await import("../src/i18n/index.js");

await i18nReady;

assert.equal(i18n.language, "fr");

assert.ok(i18n.hasResourceBundle("fr", "common"));
assert.ok(i18n.hasResourceBundle("en", "common"));

for (const namespace of namespaces) {
  assert.ok(i18n.hasResourceBundle("fr", namespace));

  assert.equal(
    Boolean(i18n.hasResourceBundle("en", namespace)),
    false,
  );
}

console.log("French startup resources: PASS");
console.log("Deferred English resources: PASS");

await loadRouteLanguage({
  params: { language: "fr" },
});

await loadRouteLanguage({
  params: { language: "unknown" },
});

assert.ok(!i18n.hasResourceBundle("en", "products"));

console.log("French route avoids English loading: PASS");
console.log("Unsupported route avoids English loading: PASS");

const first = ensureEnglishResources();
const second = ensureEnglishResources();

assert.equal(first, second);

await Promise.all([first, second]);

const result = await loadRouteLanguage({
  params: { language: "en" },
});

assert.equal(result.translationError, false);

for (const namespace of namespaces) {
  const expected = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/en/" + namespace + ".json",
      "utf8",
    ),
  );

  assert.deepEqual(
    i18n.getResourceBundle("en", namespace),
    expected,
  );
}

assert.equal(ensureEnglishResources(), first);

console.log("Concurrent English requests reused: PASS");
console.log("Seven English dictionaries verified: PASS");
console.log("Loaded resources reused: PASS");

await i18n.changeLanguage("en");

assert.equal(i18n.resolvedLanguage, "en");

const englishHeadline = i18n.t(
  "hero.headlinePrimary",
  { ns: "home" },
);

assert.ok(englishHeadline);
assert.notEqual(englishHeadline, "hero.headlinePrimary");

await i18n.changeLanguage("fr");

assert.equal(i18n.resolvedLanguage, "fr");

const frenchHeadline = i18n.t(
  "hero.headlinePrimary",
  { ns: "home" },
);

assert.ok(frenchHeadline);
assert.notEqual(frenchHeadline, "hero.headlinePrimary");
assert.notEqual(englishHeadline, frenchHeadline);

const router = fs.readFileSync(
  "src/app/router.jsx",
  "utf8",
);

const layout = fs.readFileSync(
  "src/components/layout/LanguageLayout.jsx",
  "utf8",
);

assert.ok(router.includes("loader: loadRouteLanguage"));
assert.ok(layout.includes("routeData?.translationError"));
assert.ok(layout.includes("savePreferredLanguage(language)"));

console.log("English to French switching: PASS");
console.log("Route loading contract: PASS");
console.log("Language recovery contract: PASS");

delete globalThis.window;

console.log("All language loading tests: PASS");
