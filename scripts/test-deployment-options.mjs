import assert from "node:assert/strict";
import fs from "node:fs";

const ids = [
  "dataCentre",
  "sovereignCloud",
  "privateCloud",
  "hybrid",
];

const source = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeCommercial.jsx",
  "utf8",
);

const dictionaries = {};

for (const language of ["fr", "en"]) {
  const root = "src/i18n/locales/" + language + "/";

  const dictionary = JSON.parse(
    fs.readFileSync(root + "deployment.json", "utf8"),
  );

  const product = JSON.parse(
    fs.readFileSync(root + "products.json", "utf8"),
  );

  dictionaries[language] = dictionary;

  const deployment = product.govknowledge.commercial.sovereignty.deployment;

  assert.deepEqual(
    Object.keys(dictionary.options).sort(),
    [...ids].sort(),
  );

  assert.deepEqual(
    Object.keys(deployment.options).sort(),
    [...ids].sort(),
  );

  for (const label of [
    "diagram",
    "documents",
    "processing",
    "access",
    "requirements",
    "roles",
  ]) {
    assert.ok(dictionary[label].trim().length > 3);
  }

  for (const id of ids) {
    const scenario = dictionary.options[id];

    assert.deepEqual(
      Object.keys(scenario).sort(),
      ["documents", "processing", "requirements"],
    );

    for (const value of Object.values(scenario)) {
      assert.ok(value.trim().length > 25);
    }
  }

  for (const field of ["documents", "processing", "requirements"]) {
    assert.equal(
      new Set(ids.map((id) => dictionary.options[id][field])).size,
      4,
    );
  }

  assert.match(
    dictionary.options.hybrid.documents,
    /sensibles|sensitive/i,
  );

  assert.match(
    dictionary.options.sovereignCloud.documents,
    /approuvé|approved/i,
  );

  assert.match(
    dictionary.options.privateCloud.requirements,
    /isolation/i,
  );

  assert.match(
    dictionary.options.dataCentre.processing,
    /local/i,
  );

  assert.match(
    dictionary.roles,
    /décisionnaires|decision-making/i,
  );

  assert.match(
    deployment.externalCondition,
    /autorisation|authorization/i,
  );

  assert.match(
    deployment.qualification,
    /contractuellement|contractual validation/i,
  );

  assert.doesNotMatch(
    JSON.stringify(dictionary),
    /100\s*%|zero leakage|zéro fuite|ISO 27001 certified|certifié ISO 27001/i,
  );
}

assert.deepEqual(
  Object.keys(dictionaries.fr).sort(),
  Object.keys(dictionaries.en).sort(),
);

for (const fragment of [
  "deploymentIds.map",
  "useState(deploymentIds[0])",
  "useId()",
  "setActive(id)",
  "copy.options[active]",
  'type="radio"',
  "checked={active === id}",
  'aria-live="polite"',
  "aria-controls=",
  "peer-focus-visible:",
  "gk-deployment-diagram",
  'active === "hybrid"',
  "scenario.documents",
  "scenario.processing",
  "scenario.requirements",
  "copy.roles",
  "externalServices",
  "externalCondition",
  "qualification",
]) {
  assert.ok(source.includes(fragment), fragment);
}

const i18n = fs.readFileSync("src/i18n/index.js", "utf8");

assert.ok(!i18n.includes("/deployment.json"));

console.log("Four bilingual deployment scenarios: PASS");
console.log("Distinct document locations: PASS");
console.log("Distinct AI processing environments: PASS");
console.log("Technical prerequisites: PASS");
console.log("Hybrid architecture distinction: PASS");
console.log("Human decision responsibility: PASS");
console.log("Qualified external AI access: PASS");
console.log("Interactive selection source contract: PASS");
console.log("Keyboard navigation source contract: PASS");
console.log("Global translation registration unchanged: PASS");
