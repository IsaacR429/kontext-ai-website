import assert from "node:assert/strict";
import fs from "node:fs";

const controls = [
  "ownership",
  "residency",
  "encryption",
  "keyControl",
  "modelSeparation",
];

const governance = [
  "access",
  "verification",
  "oversight",
  "accountability",
];

const options = [
  "dataCentre",
  "sovereignCloud",
  "privateCloud",
  "hybrid",
];

for (const language of ["fr", "en"]) {
  const dictionary = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/products.json",
      "utf8",
    ),
  );

  const product = dictionary.govknowledge;
  const sovereignty = product.commercial.sovereignty;
  const questions = product.evaluation.governance;

  assert.deepEqual(
    Object.keys(sovereignty.controls).sort(),
    [...controls].sort(),
  );

  assert.deepEqual(
    Object.keys(questions).sort(),
    [...governance].sort(),
  );

  assert.deepEqual(
    Object.keys(sovereignty.deployment.options).sort(),
    [...options].sort(),
  );

  for (const id of controls) {
    const item = sovereignty.controls[id];

    assert.ok(item.title.trim().length > 5);
    assert.ok(item.description.trim().length > 60);
  }

  for (const id of governance) {
    const item = questions[id];

    assert.ok(item.question.endsWith("?"));
    assert.ok(item.answer.trim().length > 60);
  }

  const ownership = sovereignty.controls.ownership;
  const residency = sovereignty.controls.residency;
  const encryption = sovereignty.controls.encryption;
  const keyControl = sovereignty.controls.keyControl;
  const models = sovereignty.controls.modelSeparation;
  const deployment = sovereignty.deployment;

  assert.match(ownership.title, /réversibilité|portability/i);
  assert.match(ownership.description, /contrat|contract/i);
  assert.match(ownership.description, /export/i);
  assert.match(ownership.description, /suppression|deleting/i);

  assert.match(residency.description, /sauvegardes|backups/i);

  assert.match(encryption.description, /chiffrement|encryption/i);

  assert.match(keyControl.description, /habilitées|authorized/i);

  assert.match(models.description, /entraîner|train/i);
  assert.match(models.description, /autorisée|authorized/i);
  assert.match(models.description, /conservation|retention/i);

  assert.match(
    deployment.externalCondition,
    /autorisation|authorization/i,
  );

  assert.match(
    deployment.qualification,
    /contractuellement|contractual validation/i,
  );

  assert.match(
    deployment.qualification,
    /réversibilité|portability/i,
  );

  assert.match(questions.access.answer, /accès|access/i);
  assert.match(questions.verification.answer, /sources/i);

  assert.match(
    questions.verification.answer,
    /insuffisantes|insufficient/i,
  );

  assert.match(
    questions.oversight.answer,
    /enregistrées|recorded/i,
  );

  assert.match(
    questions.oversight.answer,
    /conservation|retention/i,
  );

  assert.match(
    questions.accountability.answer,
    /jugement professionnel|professional judgment/i,
  );

  assert.match(
    questions.accountability.answer,
    /décision finale|final decisions/i,
  );

  const publicContent = JSON.stringify({
    sovereignty,
    questions,
  });

  assert.doesNotMatch(
    publicContent,
    /100\s*%|zero risk|zéro risque|guaranteed security|sécurité garantie/i,
  );

  assert.doesNotMatch(
    publicContent,
    /package [a-e]\b|ISO 27001 certified|certifié ISO 27001/i,
  );
}

console.log("Five bilingual sovereignty controls: PASS");
console.log("Contractual data portability: PASS");
console.log("Hosting and backup considerations: PASS");
console.log("Encryption and key management: PASS");
console.log("External AI authorization: PASS");
console.log("Four qualified deployment options: PASS");
console.log("Four institutional governance questions: PASS");
console.log("Human decision responsibility: PASS");
console.log("Recorded activity qualification: PASS");
console.log("Unsupported security guarantees excluded: PASS");
