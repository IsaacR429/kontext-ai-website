import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  SECTOR_CATALOGUE,
} from "../src/data/sectors.js";

await i18nReady;

assert.equal(SECTOR_CATALOGUE.length, 5);

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary =
    i18n.getResourceBundle(language, "sectors");

  const expertise =
    i18n.getResourceBundle(language, "expertise");

  const t = i18n.getFixedT(language, "sectors");

  const examples = new Set();
  const startingPoints = new Set();

  for (const sector of SECTOR_CATALOGUE) {
    const detail = dictionary.details[sector.id];

    assert.ok(detail);

    for (const key of [
      "headline",
      "challenge",
      "response",
      "example",
      "start",
    ]) {
      const fullKey =
        "details." + sector.id + "." + key;

      assert.ok(detail[key].trim().length > 10);

      assert.equal(t(fullKey), detail[key]);
    }

    assert.deepEqual(
      Object.keys(detail.outcomes).sort(),
      ["first", "second", "third"],
    );

    examples.add(detail.example);
    startingPoints.add(detail.start);

    assert.ok(
      sector.expertiseIds.includes("cybersecurity"),
    );
  }

  assert.equal(examples.size, 5);
  assert.equal(startingPoints.size, 5);

  assert.equal(
    t("expertise:page.exampleLabel"),
    expertise.page.exampleLabel,
  );

  assert.equal(
    t("expertise:page.startLabel"),
    expertise.page.startLabel,
  );

  const details = dictionary.details;

  assert.match(
    details.publicAdministration.example,
    /GovKnowledge/,
  );

  assert.match(
    details.banking.response,
    /intelligence artificielle|artificial intelligence/i,
  );

  assert.match(
    details.banking.example,
    /responsabilit|responsib/i,
  );

  assert.match(
    details.insurance.example,
    /gestionnaire|claims handler/i,
  );

  assert.match(
    details.telecommunications.example,
    /PI-SPI/,
  );

  assert.match(
    details.telecommunications.example,
    /prototype/i,
  );

  assert.match(
    details.enterprises.example,
    /holding/i,
  );

  const publicText = JSON.stringify(details);

  assert.doesNotMatch(
    publicText,
    /(?<![\p{L}\p{M}\p{N}_])(?:Balance\s+Management|BMC|SVT|CORIS|Yennenga)(?![\p{L}\p{M}\p{N}_])/iu,
  );
}

const page = fs.readFileSync(
  "src/pages/sectors/SectorsPage.jsx",
  "utf8",
);

assert.ok(page.includes("expertise:page.exampleLabel"));
assert.ok(page.includes("expertise:page.startLabel"));
assert.ok(page.includes("resolveSectorSelection(hash)"));
assert.ok(page.includes("sector={selected}"));
assert.ok(page.includes("<RelatedOfferings"));
assert.ok(page.includes("sector.imageName"));
assert.ok(page.includes("aria-current="));

console.log("Five commercial industry presentations: PASS");
console.log("Five independent practical examples: PASS");
console.log("Five measurable starting points: PASS");
console.log("Fifteen expected outcomes: PASS");
console.log("Shared bilingual labels resolved: PASS");
console.log("GovKnowledge public sector example: PASS");
console.log("Bank credit responsibility preserved: PASS");
console.log("Insurance human review preserved: PASS");
console.log("PI-SPI prototype positioning: PASS");
console.log("Holding company opportunity: PASS");
console.log("Prospective client names excluded: PASS");
console.log("Existing industry navigation preserved: PASS");
