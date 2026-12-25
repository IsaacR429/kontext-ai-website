import assert from "node:assert/strict";
import fs from "node:fs";

import { getPagePath } from "../src/data/navigation.js";
import { CONTACT_OPTIONS } from "../src/data/contact.js";

const dictionaries = {};

function keys(value, prefix = "") {
  return Object.entries(value).flatMap(([key, item]) => {
    const name = prefix ? prefix + "." + key : key;

    return typeof item === "string"
      ? [name]
      : keys(item, name);
  });
}

for (const language of ["fr", "en"]) {
  const delivery = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/delivery.json",
      "utf8",
    ),
  );

  const pilot = delivery.pilot;

  dictionaries[language] = pilot;

  assert.ok(pilot);
  assert.equal(Object.keys(delivery.stages).length, 6);

  assert.deepEqual(
    Object.keys(pilot.steps),
    ["scope", "experiment", "decide"],
  );

  assert.deepEqual(
    Object.keys(pilot.measures),
    ["time", "access", "cost"],
  );

  assert.deepEqual(
    Object.keys(pilot.investment),
    ["existing", "costs", "equipment", "procurement"],
  );

  for (const step of Object.values(pilot.steps)) {
    assert.ok(step.title.trim().length > 3);
    assert.ok(step.description.trim().length > 50);
  }

  for (const measure of Object.values(pilot.measures)) {
    assert.ok(measure.trim().length > 15);
  }

  for (const item of Object.values(pilot.investment)) {
    assert.ok(item.trim().length > 25);
  }

  assert.match(pilot.duration, /4.*6/);

  assert.match(
    pilot.durationNote,
    /sous réserve|subject to/i,
  );

  assert.match(
    pilot.durationNote,
    /autorisations|authorizations/i,
  );

  assert.match(
    pilot.exampleDescription,
    /archives/i,
  );

  assert.match(
    pilot.exampleDescription,
    /IA|AI-assisted/i,
  );

  assert.match(
    pilot.steps.decide.description,
    /arrêter|stop/i,
  );

  assert.match(
    pilot.investment.costs,
    /maintenance/i,
  );

  assert.match(
    pilot.investment.equipment,
    /avant|before/i,
  );

  assert.match(
    pilot.investment.procurement,
    /marchés|procurement/i,
  );

  assert.match(
    pilot.qualification,
    /engagement|commitment/i,
  );

  assert.doesNotMatch(
    JSON.stringify(pilot),
    /100\s*%|guaranteed ROI|guaranteed savings|économies garanties|gratuit|free of charge/i,
  );

  assert.equal(
    getPagePath(language, "contact"),
    "/" + language + "/contact",
  );
}

assert.deepEqual(
  keys(dictionaries.fr).sort(),
  keys(dictionaries.en).sort(),
);

assert.ok(
  CONTACT_OPTIONS.some(
    (option) => option.intent === "listening",
  ),
);

const page = fs.readFileSync(
  "src/pages/approach/ApproachPage.jsx",
  "utf8",
);

for (const marker of [
  "function ProgressiveInvestment(",
  'id="pilot-investment"',
  'aria-labelledby="pilot-investment-heading"',
  "copy.steps[id].title",
  "copy.steps[id].description",
  "copy.measures[id]",
  "copy.investment[id]",
  "copy.duration",
  "copy.durationNote",
  "copy.qualification",
  "copy.cta",
  "lg:grid-cols-3",
  'search: "?intent=listening"',
]) {
  assert.ok(page.includes(marker), marker);
}

const methodology = page.indexOf("<DeliveryMethodology");
const pilot = page.indexOf("<ProgressiveInvestment");
const principles = page.indexOf("<DeliveryPrinciples");

assert.ok(methodology >= 0);
assert.ok(pilot > methodology);
assert.ok(principles > pilot);

console.log("Three progressive engagement stages: PASS");
console.log("Public administration archive example: PASS");
console.log("Three measurable pilot indicators: PASS");
console.log("Qualified four-to-six-week duration: PASS");
console.log("Investment and operating costs: PASS");
console.log("Equipment assessment before purchase: PASS");
console.log("Procurement considerations: PASS");
console.log("Institutional decision authority: PASS");
console.log("Bilingual pilot content: PASS");
console.log("Existing listening contact intent: PASS");
console.log("Existing methodology placement: PASS");
console.log("Unsupported financial guarantees excluded: PASS");
