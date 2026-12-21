import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  STRATEGIC_PILLARS,
  getStrategicPillar,
  getPillarsForExpertise,
} from "../src/data/strategy.js";

import {
  EXPERTISE_CATALOGUE,
  getExpertise,
} from "../src/data/expertise.js";

import {
  DELIVERY_PRINCIPLES,
  getDeliveryPrinciple,
} from "../src/data/approach.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

const expectedIds = [
  "modernization",
  "governedIntelligence",
  "operationalResilience",
  "localAutonomy",
];

assert.deepEqual(
  STRATEGIC_PILLARS.map((pillar) => pillar.id),
  expectedIds,
);

assert.ok(Object.isFrozen(STRATEGIC_PILLARS));

assert.equal(
  new Set(
    STRATEGIC_PILLARS.map((pillar) => pillar.number),
  ).size,
  4,
);

assert.throws(
  () => getStrategicPillar("unknown"),
);

const coveredExpertise = new Set();
const coveredPrinciples = new Set();

let expertiseRelationships = 0;
let principleRelationships = 0;

for (const pillar of STRATEGIC_PILLARS) {
  assert.equal(
    getStrategicPillar(pillar.id),
    pillar,
  );

  assert.ok(Object.isFrozen(pillar));
  assert.ok(Object.isFrozen(pillar.expertiseIds));
  assert.ok(Object.isFrozen(pillar.principleIds));

  assert.ok(pillar.expertiseIds.length > 0);
  assert.ok(pillar.principleIds.length > 0);

  assert.equal(
    new Set(pillar.expertiseIds).size,
    pillar.expertiseIds.length,
  );

  assert.equal(
    new Set(pillar.principleIds).size,
    pillar.principleIds.length,
  );

  for (const id of pillar.expertiseIds) {
    assert.equal(getExpertise(id).id, id);
    coveredExpertise.add(id);
    expertiseRelationships += 1;
  }

  for (const id of pillar.principleIds) {
    assert.equal(getDeliveryPrinciple(id).id, id);
    coveredPrinciples.add(id);
    principleRelationships += 1;
  }
}

assert.deepEqual(
  [...coveredExpertise].sort(),
  EXPERTISE_CATALOGUE.map(
    (entry) => entry.id,
  ).sort(),
);

assert.deepEqual(
  [...coveredPrinciples].sort(),
  DELIVERY_PRINCIPLES.map(
    (entry) => entry.id,
  ).sort(),
);

assert.deepEqual(
  getStrategicPillar("localAutonomy").expertiseIds,
  EXPERTISE_CATALOGUE.map(
    (entry) => entry.id,
  ),
);

for (const capability of EXPERTISE_CATALOGUE) {
  const matches = getPillarsForExpertise(capability.id);

  assert.ok(matches.length >= 2);

  for (const pillar of matches) {
    assert.ok(
      pillar.expertiseIds.includes(capability.id),
    );
  }
}

assert.deepEqual(
  getPillarsForExpertise("unknown"),
  [],
);

assert.equal(expertiseRelationships, 19);
assert.equal(principleRelationships, 9);

console.log("Four canonical strategic pillars: PASS");
console.log("All seven expertise capabilities referenced: PASS");
console.log("All four delivery principles referenced: PASS");
console.log("Cross-cutting local autonomy: PASS");
console.log("Reverse expertise relationships: PASS");
console.log(
  "Pillar-to-expertise relationships:",
  expertiseRelationships,
);
console.log(
  "Pillar-to-delivery-principle relationships:",
  principleRelationships,
);

await i18nReady;

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(
    ([key, value]) => {
      const fullKey = prefix
        ? `${prefix}.${key}`
        : key;

      return value !== null &&
        typeof value === "object"
        ? flatten(value, fullKey)
        : [[fullKey, value]];
    },
  );
}

const dictionaries = {};

const requiredKeys = [
  "strategy.eyebrow",
  "strategy.title",
  "strategy.description",
  "strategy.expertiseLabel",
  ...STRATEGIC_PILLARS.flatMap((pillar) => [
    pillar.titleKey,
    pillar.descriptionKey,
  ]),
];

for (const language of SUPPORTED_LANGUAGES) {
  const bundle = i18n.getResourceBundle(
    language,
    "expertise",
  );

  const dictionary = Object.fromEntries(
    flatten({ strategy: bundle.strategy }),
  );

  dictionaries[language] = dictionary;

  assert.deepEqual(
    Object.keys(dictionary).sort(),
    [...requiredKeys].sort(),
  );

  const t = i18n.getFixedT(language, "expertise");

  for (const [key, value] of Object.entries(dictionary)) {
    assert.equal(typeof value, "string");
    assert.ok(value.trim().length > 0);
    assert.equal(t(key), value);
  }

  for (const pillar of STRATEGIC_PILLARS) {
    for (const expertiseId of pillar.expertiseIds) {
      const capability = getExpertise(expertiseId);

      assert.ok(t(capability.titleKey).trim());
      assert.notEqual(
        t(capability.titleKey),
        capability.titleKey,
      );
    }
  }

  assert.equal(
    getPagePath(language, "expertise"),
    `/${language}/expertise`,
  );
}

assert.equal(
  Object.keys(dictionaries.fr).length,
  12,
);

assert.deepEqual(
  Object.keys(dictionaries.fr).sort(),
  Object.keys(dictionaries.en).sort(),
);

assert.match(
  dictionaries.fr["strategy.title"],
  /v\u00e9ritables/u,
);

assert.match(
  dictionaries.fr[
    "strategy.pillars.governedIntelligence.title"
  ],
  /ma\u00eetris\u00e9e/u,
);

assert.match(
  dictionaries.fr[
    "strategy.pillars.operationalResilience.title"
  ],
  /R\u00e9silience/u,
);

assert.match(
  dictionaries.fr[
    "strategy.pillars.localAutonomy.title"
  ],
  /comp\u00e9tences/u,
);

console.log("Strategic dictionary parity: PASS");
console.log("Bilingual strategic content resolved: PASS");
console.log("Critical French accents: PASS");

const componentSource = fs.readFileSync(
  "src/components/sections/StrategicPillars.jsx",
  "utf8",
);

const pageSource = fs.readFileSync(
  "src/pages/expertise/ExpertisePage.jsx",
  "utf8",
);

assert.ok(
  componentSource.includes("STRATEGIC_PILLARS.map"),
);

assert.ok(
  componentSource.includes("getExpertise(expertiseId)"),
);

assert.ok(
  componentSource.includes("#expertise-${capability.id}"),
);

assert.ok(
  componentSource.includes("showExpertiseLinks"),
);

const introPosition = pageSource.indexOf("<PageIntro");
const strategyPosition = pageSource.indexOf("<StrategicPillars");
const indexPosition = pageSource.indexOf("<ExpertiseIndex");

assert.ok(introPosition >= 0);
assert.ok(strategyPosition > introPosition);
assert.ok(indexPosition >= 0);
assert.ok(strategyPosition > indexPosition);

assert.ok(
  pageSource.includes("`expertise-${capability.id}`"),
);

console.log("Reusable strategic component: PASS");
console.log("Existing expertise anchor contract: PASS");
console.log("Expertise page placement: PASS");
console.log(
  "Strategic translation keys per language:",
  Object.keys(dictionaries.fr).length,
);

console.log("\nAll strategic foundation tests: PASS");

assert.deepEqual(
  getPillarsForExpertise("cybersecurity").map((pillar) => pillar.id),
  ["governedIntelligence", "operationalResilience", "localAutonomy"],
);

console.log("Cybersecurity strategic relationships: PASS");
