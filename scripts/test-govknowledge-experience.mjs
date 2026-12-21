import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import { getProduct } from "../src/data/products.js";
import { getSector } from "../src/data/sectors.js";

await i18nReady;

const product = getProduct("govknowledge");
const prefix = "govknowledge.experience";

const userIds = [
  "executives",
  "departmentLeaders",
  "operations",
  "legalCompliance",
  "auditGovernance",
  "informationManagement",
  "newEmployees",
];

const journeyIds = [
  "knowledge",
  "question",
  "verification",
  "application",
];

const sectionKeys = [
  "title",
  "description",
  "questionLabel",
  "valueLabel",
  "disclaimer",
  "usersTitle",
  "usersDescription",
  "journeyTitle",
  "journeyDescription",
];

const caseKeys = [
  "title",
  "description",
  "question",
  "value",
];

const contentKeys = [
  ...sectionKeys,
  ...product.sectorIds.flatMap((id) =>
    caseKeys.map((key) => `cases.${id}.${key}`),
  ),
  ...userIds.flatMap((id) => [
    `users.${id}.title`,
    `users.${id}.description`,
  ]),
  ...journeyIds.flatMap((id) => [
    `journey.${id}.title`,
    `journey.${id}.description`,
  ]),
];

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    return value !== null && typeof value === "object"
      ? flatten(value, fullKey)
      : [[fullKey, value]];
  });
}

assert.equal(product.sectorIds.length, 4);
assert.equal(userIds.length, 7);
assert.equal(journeyIds.length, 4);
assert.equal(contentKeys.length, 47);
assert.equal(new Set(contentKeys).size, 47);

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");
  const sectorT = i18n.getFixedT(language, "sectors");

  const bundle = i18n.getResourceBundle(
    language,
    "products",
  ).govknowledge.experience;

  assert.deepEqual(
    Object.keys(bundle.cases).sort(),
    [...product.sectorIds].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.users).sort(),
    [...userIds].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.journey).sort(),
    [...journeyIds].sort(),
  );

  const dictionary = Object.fromEntries(flatten(bundle));

  assert.deepEqual(
    Object.keys(dictionary).sort(),
    [...contentKeys].sort(),
  );

  for (const key of contentKeys) {
    const value = dictionary[key];

    assert.equal(typeof value, "string", key);
    assert.ok(value.trim().length > 0, key);
    assert.equal(t(`${prefix}.${key}`), value);
  }

  for (const sectorId of product.sectorIds) {
    const sector = getSector(sectorId);

    assert.notEqual(
      sectorT(sector.titleKey),
      sector.titleKey,
    );

    assert.ok(
      bundle.cases[sectorId].question.trim().endsWith("?"),
    );
  }

  assert.equal(
    new Set(
      product.sectorIds.map(
        (id) => bundle.cases[id].question,
      ),
    ).size,
    4,
  );
}

console.log("Four canonical institutional scenarios: PASS");
console.log("Four distinct example questions: PASS");
console.log("Seven institutional user profiles: PASS");
console.log("Four user experience stages: PASS");
console.log("Existing sector translations reused: PASS");
console.log("Bilingual experience content resolved: PASS");

const fr = i18n.getResourceBundle(
  "fr",
  "products",
).govknowledge.experience;

const en = i18n.getResourceBundle(
  "en",
  "products",
).govknowledge.experience;

assert.match(fr.valueLabel, /recherch\u00e9e/u);
assert.match(fr.users.operations.title, /\u00c9quipes/u);
assert.match(fr.users.legalCompliance.title, /conformit\u00e9/u);
assert.match(fr.disclaimer, /droits d'acc\u00e8s/u);
assert.match(en.disclaimer, /illustrative/i);
assert.match(en.disclaimer, /access rights/i);

console.log("Critical French accents: PASS");
console.log("Illustrative scenario and access limitations: PASS");

const experienceSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeExperience.jsx",
  "utf8",
);

const detailSource = fs.readFileSync(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx",
  "utf8",
);

assert.ok(
  experienceSource.includes("product.sectorIds.map"),
);

assert.ok(
  experienceSource.includes("getSector(sectorId)"),
);

assert.ok(
  experienceSource.includes('useTranslation("sectors"'),
);

assert.ok(
  experienceSource.includes("setSelectedId(sectorId)"),
);

assert.ok(
  experienceSource.includes("aria-pressed={selected}"),
);

assert.ok(
  experienceSource.includes(
    'aria-controls="govknowledge-active-use-case"',
  ),
);

assert.ok(
  experienceSource.includes('aria-live="polite"'),
);

assert.ok(experienceSource.includes('type="button"'));
assert.ok(experienceSource.includes("userIds.map"));
assert.ok(experienceSource.includes("journeyIds.map"));

for (const id of [...userIds, ...journeyIds]) {
  assert.ok(
    experienceSource.includes(`"${id}"`),
  );
}

assert.ok(
  !/<main\b|<h1\b/.test(experienceSource),
);

const contextPosition = detailSource.indexOf(
  "<InstitutionalContext",
);

const experiencePosition = detailSource.indexOf(
  "<GovKnowledgeExperience",
);

const previewPosition = detailSource.indexOf(
  "<DemonstrationPreview",
);

const visionPosition = detailSource.indexOf(
  "<GovKnowledgeVision",
);

assert.ok(contextPosition >= 0);
assert.ok(previewPosition > contextPosition);
assert.ok(experiencePosition > previewPosition);
assert.ok(visionPosition > experiencePosition);

assert.equal(
  detailSource.split(
    '${prefix}.previewDescription',
  ).length - 1,
  1,
);

console.log("Interactive sector selector configured: PASS");
console.log("Accessible selection state configured: PASS");
console.log("Institutional content placement: PASS");
console.log("Existing demonstration and vision preserved: PASS");
console.log("Duplicate demonstration description removed: PASS");
console.log("New translation keys per language:", contentKeys.length);

console.log("\nAll GovKnowledge experience tests: PASS");


assert.ok(experienceSource.includes("useState(userIds[0])"));
assert.ok(experienceSource.includes("userIds.includes(selectedUserId)"));
assert.ok(experienceSource.includes("setSelectedUserId(userId)"));
assert.ok(experienceSource.includes("userId === activeUserId"));

assert.ok(
  experienceSource.includes('aria-controls="govknowledge-active-profile"'),
);

assert.ok(
  experienceSource.includes('id="govknowledge-active-profile"'),
);

assert.ok(
  experienceSource.includes('aria-labelledby="govknowledge-users-heading"'),
);

assert.ok(
  experienceSource.includes('t(`${userPrefix}.description`)'),
);

assert.ok(
  experienceSource.includes("index < journeyIds.length - 1"),
);

console.log("Interactive institutional profile explorer: PASS");
console.log("Canonical institutional profile selection: PASS");
console.log("Accessible profile selection configured: PASS");
console.log("Connected four-stage knowledge journey: PASS");
