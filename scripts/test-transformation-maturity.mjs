import assert from "node:assert/strict";
import fs from "node:fs";

import { getPagePath } from "../src/data/navigation.js";

const stages = [
  "structure",
  "understand",
  "optimize",
  "anticipate",
];

const page = fs.readFileSync(
  "src/pages/home/HomePage.jsx",
  "utf8",
);

const component = fs.readFileSync(
  "src/pages/home/sections/TransformationSection.jsx",
  "utf8",
);

for (const language of ["fr", "en"]) {
  const home = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/home.json",
      "utf8",
    ),
  );

  const data = home.transformation;

  assert.deepEqual(Object.keys(data.stages), stages);

  assert.equal(
    new Set(
      stages.map(id => data.stages[id].example),
    ).size,
    4,
  );

  for (const id of stages) {
    const stage = data.stages[id];

    assert.ok(stage.title.trim());
    assert.ok(stage.headline.trim());
    assert.ok(stage.description.trim().length > 30);
    assert.ok(stage.example.trim().length > 20);

    assert.ok(component.includes('"' + id + '"'));
  }

  assert.match(data.note, /chacune|any of these/i);

  assert.match(
    data.stages.structure.description,
    /archives/i,
  );

  assert.match(
    data.stages.understand.description,
    /sources/i,
  );

  assert.match(
    data.stages.optimize.example,
    /crédit|credit/i,
  );

  assert.match(
    data.stages.anticipate.example,
    /filiales|subsidiaries/i,
  );

  assert.match(
    data.stages.anticipate.description,
    /scénarios|scenarios/i,
  );

  assert.doesNotMatch(
    JSON.stringify(data),
    /100\s*%|guaranteed|garanti à|zero risk/i,
  );

  assert.equal(
    getPagePath(language, "approach"),
    "/" + language + "/approach",
  );

  assert.ok(home.institutionalTrust);

  assert.equal(
    Object.keys(home.priorities.items).length,
    8,
  );
}

const positions = [
  "<KontextAISection />",
  "<TransformationSection />",
  "<CommitmentSection />",
  "<EngagementSection />",
].map(marker => page.indexOf(marker));

assert.ok(
  positions.every(
    (position, index) =>
      position >= 0 &&
      (index === 0 || position > positions[index - 1]),
  ),
);

assert.equal(
  page.split("<TransformationSection />").length,
  2,
);

for (const marker of [
  "transformation-heading",
  "stages.map",
  "lg:grid-cols-4",
  "grid-cols-1",
  "<ol",
  "<li",
  'getPagePath(language, "approach")',
  ".example",
  ".description",
  ".headline",
]) {
  assert.ok(component.includes(marker), marker);
}

console.log("Four bilingual transformation stages: PASS");
console.log("Four distinct examples: PASS");
console.log("Flexible starting point: PASS");
console.log("Existing systems considered: PASS");
console.log("Institutional document example: PASS");
console.log("Credit operations example: PASS");
console.log("Subsidiary financial planning example: PASS");
console.log("Localized approach destination: PASS");
console.log("Responsive progression layout: PASS");
console.log("Existing regional priorities retained: PASS");
console.log("Homepage placement: PASS");
