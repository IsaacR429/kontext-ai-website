import fs from "node:fs";
import assert from "node:assert/strict";
import { getProduct } from "../src/data/products.js";

const ids = [
  "publicAdministration",
  "banking",
  "insurance",
  "enterprises"
];

const product = getProduct("govknowledge");

assert.deepEqual(
  [...product.sectorIds].sort(),
  [...ids].sort()
);

for (const language of ["fr", "en"]) {

  const dictionary = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/products.json",
      "utf8"
    )
  );

  const experience = dictionary.govknowledge.experience;
  const cases = experience.cases;

  assert.deepEqual(
    Object.keys(cases).sort(),
    [...ids].sort()
  );

  assert.equal(Object.keys(experience.users).length, 7);
  assert.equal(Object.keys(experience.journey).length, 4);

  const questions = new Set();

  for (const id of ids) {

    const item = cases[id];

    assert.deepEqual(
      Object.keys(item).sort(),
      ["description", "question", "title", "value"]
    );

    assert.ok(item.title.length > 15);
    assert.ok(item.description.length > 60);
    assert.ok(item.value.length > 30);
    assert.ok(item.question.length > 50);

    assert.ok(item.question.endsWith("?"));
    assert.equal((item.question.match(/\?/g) || []).length, 1);

    assert.ok(item.question.split(/\s+/).length <= 45);
    assert.ok(item.description.split(/\s+/).length <= 65);

    assert.match(item.description, /GovKnowledge/);
    assert.match(item.description, /pourrait|could/i);

    questions.add(item.question);
  }

  assert.equal(questions.size, 4);

  assert.match(
    cases.publicAdministration.question,
    /décret|decree/i
  );

  assert.match(
    cases.publicAdministration.question,
    /obligations/i
  );

  assert.match(
    cases.banking.question,
    /crédit|credit/i
  );

  assert.match(
    cases.banking.question,
    /incohérences|inconsistencies/i
  );

  assert.match(
    cases.banking.value,
    /habilitées|authorized personnel/i
  );

  assert.match(
    cases.insurance.question,
    /exclusions/i
  );

  assert.match(
    cases.insurance.value,
    /habilité|authorized person/i
  );

  assert.match(
    cases.enterprises.question,
    /filiales|subsidiaries/i
  );

  assert.match(
    cases.enterprises.question,
    /charges|expenses/i
  );

  assert.match(
    cases.enterprises.question,
    /chiffre d’affaires|revenue/i
  );

  assert.match(
    cases.enterprises.question,
    /année précédente|last year/i
  );

  assert.match(
    experience.disclaimer,
    /illustratives|illustrative/i
  );

  assert.match(
    experience.disclaimer,
    /développement|under development/i
  );

  assert.match(
    experience.disclaimer,
    /droits d'accès|access rights/i
  );

  assert.match(
    experience.disclaimer,
    /évaluation technique|technical assessment/i
  );

  assert.match(
    experience.disclaimer,
    /responsabilité|responsible/i
  );

  assert.doesNotMatch(
    JSON.stringify(cases),
    /Package [A-E]\b|CORIS|Yennenga|100\s*%/i
  );
}

const component = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeExperience.jsx",
  "utf8"
);

assert.ok(component.includes("product.sectorIds.map"));
assert.ok(component.includes("aria-pressed"));
assert.ok(component.includes("govknowledge-active-use-case"));
assert.ok(component.includes("blockquote"));

console.log("Four bilingual commercial scenarios: PASS");
console.log("Regulatory comparison: PASS");
console.log("Credit documentation and human authority: PASS");
console.log("Insurance contract and human review: PASS");
console.log("Subsidiary financial comparison: PASS");
console.log("Distinct practical questions: PASS");
console.log("Technical maturity qualification: PASS");
console.log("Access rights and human responsibility: PASS");
console.log("Commercial packages excluded: PASS");
console.log("Prospective client identities excluded: PASS");
console.log("Interactive presentation retained: PASS");
