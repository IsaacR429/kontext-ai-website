import assert from "node:assert/strict";
import fs from "node:fs";

import { DELIVERY_STAGES } from "../src/data/approach.js";

const ids = DELIVERY_STAGES.map((stage) => stage.id);

assert.equal(ids.length, 6);

const dictionaries = {};

for (const language of ["fr", "en"]) {
  const root = "src/i18n/locales/" + language + "/";

  const content = JSON.parse(
    fs.readFileSync(root + "delivery.json", "utf8"),
  );

  const approach = JSON.parse(
    fs.readFileSync(root + "approach.json", "utf8"),
  );

  dictionaries[language] = content;

  assert.deepEqual(
    Object.keys(content.stages).sort(),
    [...ids].sort(),
  );

  assert.deepEqual(
    Object.keys(approach.methodology).sort(),
    [...ids].sort(),
  );

  assert.equal(Object.keys(approach.principles).length, 4);

  for (const field of [
    "contribution",
    "deliverable",
    "decision",
  ]) {
    assert.ok(content[field].trim().length > 3);

    const values = ids.map((id) => content.stages[id][field]);

    assert.equal(new Set(values).size, 6);

    for (const value of values) {
      assert.ok(value.trim().length > 35);
    }
  }

  for (const id of ids) {
    assert.deepEqual(
      Object.keys(content.stages[id]).sort(),
      ["contribution", "decision", "deliverable"],
    );

    assert.ok(approach.methodology[id].outcome.trim());
  }

  assert.match(
    content.stages.design.deliverable,
    /investissement|investment/i,
  );

  assert.match(
    content.stages.assessment.deliverable,
    /coûts|costs/i,
  );

  assert.match(
    content.stages.validation.deliverable,
    /résultats|results/i,
  );

  assert.match(
    content.stages.validation.decision,
    /arrêter|stop/i,
  );

  assert.match(
    content.stages.implementation.decision,
    /réception|acceptance/i,
  );

  assert.match(
    content.stages.autonomy.deliverable,
    /maintenance/i,
  );

  assert.match(
    content.stages.autonomy.contribution,
    /formations|training/i,
  );

  assert.doesNotMatch(
    JSON.stringify(content),
    /100\s*%|guaranteed savings|économies garanties|zero risk|zéro risque/i,
  );
}

assert.deepEqual(
  Object.keys(dictionaries.fr).sort(),
  Object.keys(dictionaries.en).sort(),
);

const page = fs.readFileSync(
  "src/pages/approach/ApproachPage.jsx",
  "utf8",
);

for (const fragment of [
  "function InstitutionalDeliveryDetails(",
  "stageId={selectedStage.id}",
  "copy.stages[stageId]",
  "stage.contribution",
  "stage.deliverable",
  "stage.decision",
  "t(selectedStage.outcomeKey)",
  "DELIVERY_STAGES.map",
  "DELIVERY_PRINCIPLES.map",
  "disabled={selectedIndex === 0}",
  "disabled={selectedIndex === DELIVERY_STAGES.length - 1}",
  'aria-live="polite"',
  'search: "?intent=listening"',
]) {
  assert.ok(page.includes(fragment), fragment);
}

const globalTranslations = fs.readFileSync(
  "src/i18n/index.js",
  "utf8",
);

assert.ok(!globalTranslations.includes("/delivery.json"));

console.log("Six canonical institutional delivery stages: PASS");
console.log("Six distinct institutional contributions: PASS");
console.log("Six distinct proposed deliverables: PASS");
console.log("Six distinct decision points: PASS");
console.log("Investment and operating cost assessment: PASS");
console.log("Pilot decision authority: PASS");
console.log("Deployment acceptance criteria: PASS");
console.log("Skills transfer and handover: PASS");
console.log("Existing interactive navigation retained: PASS");
console.log("Four delivery principles retained: PASS");
console.log("Bilingual delivery content: PASS");
console.log("Unsupported guarantees excluded: PASS");
