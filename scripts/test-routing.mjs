import assert from "node:assert/strict";

import i18n, {
  i18nReady,
} from "../src/i18n/index.js";

import {
  LANGUAGE_STORAGE_KEY,
  isSupportedLanguage,
  readPreferredLanguage,
  savePreferredLanguage,
  getLanguageHome,
  getLanguageSwitchTarget,
} from "../src/i18n/routing.js";

const values = new Map();

const storage = {
  getItem(key) {
    return values.get(key) ?? null;
  },
  setItem(key, value) {
    values.set(key, value);
  },
};

const unavailableStorage = {
  getItem() {
    throw new Error("Storage unavailable");
  },
  setItem() {
    throw new Error("Storage unavailable");
  },
};

assert.equal(isSupportedLanguage("fr"), true);
assert.equal(isSupportedLanguage("en"), true);
assert.equal(isSupportedLanguage("es"), false);

console.log("Supported languages: PASS");

assert.equal(readPreferredLanguage(storage), "fr");

console.log("Default French preference: PASS");

assert.equal(savePreferredLanguage("en", storage), true);
assert.equal(readPreferredLanguage(storage), "en");

assert.equal(savePreferredLanguage("fr", storage), true);
assert.equal(readPreferredLanguage(storage), "fr");

console.log("Language persistence: PASS");

assert.equal(savePreferredLanguage("es", storage), false);
assert.equal(readPreferredLanguage(storage), "fr");

values.set(LANGUAGE_STORAGE_KEY, "invalid");

assert.equal(readPreferredLanguage(storage), "fr");

console.log("Invalid preference handling: PASS");

assert.equal(readPreferredLanguage(unavailableStorage), "fr");
assert.equal(
  savePreferredLanguage("en", unavailableStorage),
  false
);

console.log("Unavailable storage handling: PASS");

assert.equal(getLanguageHome("fr"), "/fr/");
assert.equal(getLanguageHome("en"), "/en/");
assert.equal(getLanguageHome("invalid"), "/fr/");

console.log("Localized homepage paths: PASS");

assert.deepEqual(
  getLanguageSwitchTarget(
    {
      pathname: "/fr/",
      search: "",
      hash: "",
    },
    "en"
  ),
  {
    pathname: "/en/",
    search: "",
    hash: "",
  }
);

console.log("French to English route: PASS");

assert.deepEqual(
  getLanguageSwitchTarget(
    {
      pathname: "/en/",
      search: "",
      hash: "",
    },
    "fr"
  ),
  {
    pathname: "/fr/",
    search: "",
    hash: "",
  }
);

console.log("English to French route: PASS");

assert.deepEqual(
  getLanguageSwitchTarget(
    {
      pathname: "/fr/products/govknowledge",
      search: "?source=homepage",
      hash: "#overview",
    },
    "en"
  ),
  {
    pathname: "/en/products/govknowledge",
    search: "?source=homepage",
    hash: "#overview",
  }
);

console.log("Nested route preservation: PASS");
console.log("Query and fragment preservation: PASS");

assert.deepEqual(
  getLanguageSwitchTarget(
    { pathname: "/fr" },
    "en"
  ),
  {
    pathname: "/en/",
    search: "",
    hash: "",
  }
);

console.log("Homepage path normalization: PASS");

assert.throws(() => {
  getLanguageSwitchTarget(
    { pathname: "/fr/" },
    "invalid"
  );
});

assert.throws(() => {
  getLanguageSwitchTarget(
    { pathname: "/invalid/" },
    "en"
  );
});

console.log("Unsupported route rejection: PASS");

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;

    return typeof value === "object" && value !== null
      ? flatten(value, path)
      : [[path, value]];
  });
}

const fr = Object.fromEntries(
  flatten(i18n.getResourceBundle("fr", "common"))
);

const en = Object.fromEntries(
  flatten(i18n.getResourceBundle("en", "common"))
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort()
);

for (const [language, dictionary] of [
  ["fr", fr],
  ["en", en],
]) {
  const t = i18n.getFixedT(language, "common");

  for (const [key, value] of Object.entries(dictionary)) {
    assert.equal(typeof value, "string");
    assert.ok(value.trim().length > 0);
    assert.equal(t(key), value);
  }
}

console.log("Dictionary parity and resolution: PASS");
console.log("Translation keys per language:", Object.keys(fr).length);

await i18n.changeLanguage("en");

assert.equal(i18n.t("navigation.home"), "Home");

await i18n.changeLanguage("fr");

assert.equal(i18n.t("navigation.home"), "Accueil");

console.log("Translation engine regression: PASS");

console.log("\nAll routing foundation tests: PASS");