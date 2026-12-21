import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  EXPERTISE_CATALOGUE,
} from "../src/data/expertise.js";

await i18nReady;

assert.equal(EXPERTISE_CATALOGUE.length, 7);

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "expertise");

  const dictionary =
    i18n.getResourceBundle(language, "expertise");

  const examples = new Set();
  const startingPoints = new Set();

  for (const key of ["exampleLabel", "startLabel"]) {
    assert.equal(
      t("page." + key),
      dictionary.page[key],
    );

    assert.ok(dictionary.page[key].trim());
  }

  for (const capability of EXPERTISE_CATALOGUE) {
    const detail = dictionary.details[capability.id];

    for (const key of [
      "headline",
      "challenge",
      "response",
      "example",
      "start",
    ]) {
      const fullKey =
        "details." + capability.id + "." + key;

      assert.ok(detail[key].trim().length > 8);

      assert.equal(t(fullKey), detail[key]);
    }

    assert.equal(
      Object.keys(detail.outcomes).length,
      3,
    );

    examples.add(detail.example);
    startingPoints.add(detail.start);
  }

  assert.equal(examples.size, 7);
  assert.equal(startingPoints.size, 7);

  assert.match(
    dictionary.details.cybersecurity.response,
    /CIS Benchmarks/,
  );

  assert.match(
    dictionary.details.automation.response,
    /intelligence artificielle|artificial intelligence/i,
  );
}

const source = fs.readFileSync(
  "src/pages/expertise/ExpertisePage.jsx",
  "utf8",
);

assert.ok(source.includes("page.exampleLabel"));
assert.ok(source.includes("page.startLabel"));
assert.ok(source.includes("resolveExpertiseSelection(hash)"));
assert.ok(source.includes("capability={selected}"));
assert.ok(source.includes("aria-current="));
assert.ok(source.includes("?intent=listening"));

console.log("Seven bilingual commercial services: PASS");
console.log("Seven distinct practical examples: PASS");
console.log("Seven distinct starting points: PASS");
console.log("Twenty-one expected outcomes: PASS");
console.log("Human decision responsibility content prepared: PASS");
console.log("Existing service navigation preserved: PASS");
