import assert from "node:assert/strict";
import fs from "node:fs";

import {
  SECTOR_CATALOGUE,
} from "../src/data/sectors.js";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

const ids = [
  "publicAdministration",
  "banking",
  "insurance",
  "telecommunications",
  "enterprises",
];

assert.deepEqual(
  SECTOR_CATALOGUE.map(item => item.id).sort(),
  [...ids].sort(),
);

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = i18n.getResourceBundle(
    language,
    "sectors",
  );

  const t = i18n.getFixedT(language, "sectors");

  const pilots = dictionary.pilots;

  assert.ok(pilots);
  assert.equal(Object.keys(pilots).length, 8);

  for (const key of ["label", "toggle", "metrics"]) {
    assert.ok(pilots[key].trim());
    assert.equal(t("pilots." + key), pilots[key]);
  }

  const questions = new Set();
  const scopes = new Set();

  for (const id of ids) {
    const pilot = pilots[id];

    assert.ok(pilot.question.endsWith("?"));
    assert.ok(pilot.question.length > 30);
    assert.ok(pilot.scope.length > 70);

    questions.add(pilot.question);
    scopes.add(pilot.scope);

    assert.equal(
      t("pilots." + id + ".question"),
      pilot.question,
    );

    assert.equal(
      t("pilots." + id + ".scope"),
      pilot.scope,
    );

    assert.deepEqual(
      Object.keys(pilot.measures).sort(),
      ["first", "second", "third"],
    );

    assert.equal(
      new Set(Object.values(pilot.measures)).size,
      3,
    );

    for (const key of ["first", "second", "third"]) {
      const value = pilot.measures[key];

      assert.ok(value.trim().length > 10);

      assert.equal(
        t("pilots." + id + ".measures." + key),
        value,
      );

      assert.doesNotMatch(value, /\d+\s*%/);
    }

    assert.ok(dictionary.details[id].example);
    assert.ok(dictionary.details[id].start);
  }

  assert.equal(questions.size, 5);
  assert.equal(scopes.size, 5);

  assert.match(
    pilots.publicAdministration.scope,
    /GovKnowledge/,
  );

  assert.match(
    pilots.banking.scope,
    /anonymisés|anonymized/i,
  );

  assert.match(
    pilots.banking.scope,
    /responsabilité|responsibility/i,
  );

  assert.match(
    pilots.insurance.scope,
    /habilités|authorized/i,
  );

  assert.match(
    pilots.insurance.scope,
    /décisions|decisions/i,
  );

  assert.match(
    pilots.telecommunications.scope,
    /prototype/i,
  );

  assert.match(
    pilots.telecommunications.scope,
    /fictives|fictional/i,
  );

  assert.match(
    pilots.enterprises.scope,
    /filiales|subsidiaries/i,
  );

  assert.doesNotMatch(
    JSON.stringify(pilots),
    /CORIS|Yennenga|Proxym|guaranteed results|résultats garantis/i,
  );
}

const page = fs.readFileSync(
  "src/pages/sectors/SectorsPage.jsx",
  "utf8",
);

for (const marker of [
  "function IndustryPilot(",
  "<IndustryPilot sector={sector}",
  "<details",
  "<summary",
  "key={sector.id}",
  "pilots.label",
  "pilots.toggle",
  "pilots.metrics",
  ".question",
  ".scope",
  ".measures.",
  "focus-visible:outline-2",
  "group-open:hidden",
  "resolveSectorSelection(hash)",
  "<RelatedOfferings",
]) {
  assert.ok(page.includes(marker), marker);
}

assert.ok(
  page.indexOf("<IndustryPilot sector=") <
  page.indexOf("<RelatedOfferings"),
);

assert.ok(
  page.indexOf("<IndustryPilot sector=") >
  page.indexOf('t("expertise:page.startLabel")'),
);

console.log("Five bilingual industry questions: PASS");
console.log("Five proposed pilot scopes: PASS");
console.log("Fifteen evaluation indicators: PASS");
console.log("Existing practical examples preserved: PASS");
console.log("Existing starting points preserved: PASS");
console.log("Public administration knowledge pilot: PASS");
console.log("Bank credit responsibility: PASS");
console.log("Insurance human responsibility: PASS");
console.log("Payment prototype qualification: PASS");
console.log("Subsidiary performance evaluation: PASS");
console.log("Prospective client names excluded: PASS");
console.log("No fabricated numerical outcomes: PASS");
console.log("Expandable presentation contract: PASS");
console.log("Existing related offerings retained: PASS");
