import assert from "node:assert/strict";
import fs from "node:fs";

for (const language of ["fr", "en"]) {
  const approach = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/approach.json",
      "utf8",
    ),
  );

  const principles = approach.principles;
  const methodology = approach.methodology;

  assert.equal(Object.keys(principles).length, 4);
  assert.equal(Object.keys(methodology).length, 6);

  assert.match(
    principles.internationalExpertise.description,
    /formats ouverts|open formats/i,
  );

  assert.match(
    principles.internationalExpertise.description,
    /interfaces/i,
  );

  assert.match(
    principles.internationalExpertise.description,
    /investissements|investments/i,
  );

  assert.match(
    principles.skillsTransfer.description,
    /documentation/i,
  );

  assert.match(
    principles.skillsTransfer.description,
    /maintenance/i,
  );

  assert.match(
    principles.technologicalAutonomy.description,
    /export/i,
  );

  assert.match(
    principles.technologicalAutonomy.description,
    /maîtrise|control/i,
  );

  assert.match(
    methodology.assessment.description,
    /applications/i,
  );

  assert.match(
    methodology.assessment.description,
    /dépendances|dependencies/i,
  );

  assert.match(
    methodology.design.description,
    /interopérabilité|interoperability/i,
  );

  assert.match(
    methodology.design.description,
    /API/i,
  );

  assert.match(
    methodology.design.description,
    /documentées|documented/i,
  );

  assert.match(
    methodology.validation.description,
    /export/i,
  );

  assert.match(
    methodology.validation.description,
    /accès|access/i,
  );

  assert.match(
    methodology.implementation.description,
    /interfaces/i,
  );

  assert.match(
    methodology.implementation.description,
    /continuité|continuity/i,
  );

  assert.match(
    methodology.autonomy.description,
    /réversibilité|portability/i,
  );

  assert.match(
    methodology.autonomy.description,
    /prestataire|provider/i,
  );

  assert.match(
    methodology.autonomy.outcome,
    /convenues|agreed/i,
  );

  for (const step of Object.values(methodology)) {
    assert.ok(step.title.trim().length > 0);
    assert.ok(step.description.trim().length > 0);
    assert.ok(step.outcome.trim().length > 0);
  }

  assert.doesNotMatch(
    JSON.stringify(approach),
    /zero lock-in|guaranteed interoperability|compatibilité garantie|100\s*%/i,
  );
}

console.log("Four existing delivery principles: PASS");
console.log("Six existing delivery stages: PASS");
console.log("Open format positioning: PASS");
console.log("Documented API positioning: PASS");
console.log("Existing investment preservation: PASS");
console.log("Technical dependency assessment: PASS");
console.log("Authorized system integration: PASS");
console.log("Access and data export evaluation: PASS");
console.log("Operational documentation: PASS");
console.log("Provider transition planning: PASS");
console.log("Qualified reversibility positioning: PASS");
console.log("Unsupported guarantees excluded: PASS");
