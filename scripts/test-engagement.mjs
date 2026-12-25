import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  getPagePath,
} from "../src/data/navigation.js";

await i18nReady;

const stepIds = [
  "understand",
  "prioritize",
  "respond",
];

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

const fr = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("fr", "home")
      .engagement,
  ),
);

const en = Object.fromEntries(
  flatten(
    i18n.getResourceBundle("en", "home")
      .engagement,
  ),
);

assert.deepEqual(
  Object.keys(fr).sort(),
  Object.keys(en).sort(),
);

assert.equal(Object.keys(fr).length, 11);

console.log("Engagement dictionary parity: PASS");

const requiredKeys = [
  "eyebrow",
  "title",
  "description",
  "closing",
  "cta",
  ...stepIds.flatMap((id) => [
    `steps.${id}.title`,
    `steps.${id}.description`,
  ]),
];

for (const language of SUPPORTED_LANGUAGES) {
  const dictionary = language === "fr" ? fr : en;
  const t = i18n.getFixedT(language, "home");

  for (const key of requiredKeys) {
    assert.ok(
      Object.hasOwn(dictionary, key),
      `${language}:${key}`,
    );

    assert.equal(
      typeof dictionary[key],
      "string",
    );

    assert.ok(dictionary[key].trim().length > 0);

    assert.equal(
      t(`engagement.${key}`),
      dictionary[key],
    );
  }

  assert.equal(
    getPagePath(language, "contact"),
    `/${language}/contact`,
  );
}

console.log("Three engagement steps: PASS");
console.log("Bilingual engagement content resolved: PASS");
console.log("Localized contact paths: PASS");


assert.equal(
  fr.title,
  "Parlons de vos besoins.",
);

assert.match(
  fr.cta,
  /\u00e9change/u,
);

assert.equal(
  fr["steps.respond.title"],
  "Proposer une solution",
);

assert.match(
  fr.description,
  /adapt\u00e9e/u,
);

assert.match(
  fr["steps.understand.description"],
  /difficult\u00e9s/u,
);

console.log("Critical French accents: PASS");

const homePageSource = fs.readFileSync(
  "src/pages/home/HomePage.jsx",
  "utf8",
);

const expectedSections = [
  "HeroSection",
  "InstitutionalTrustSection",
  "RegionalPriorities",
  "ExpertiseSection",
  "SectorsSection",

  "InitiativeIntro",
  "GovKnowledgeSection",
  "KontextAISection",
  "TransformationSection",
  "CommitmentSection",

  "EngagementSection",
];

const actualSections = [
  ...homePageSource.matchAll(
    /<([A-Z][A-Za-z0-9]*Section|InitiativeIntro|RegionalPriorities)\b/g
  ),
].map((match) => match[1]);

assert.deepEqual(
  actualSections,
  expectedSections,
);

console.log("Eleven homepage sections present and ordered: PASS");

const sectionSource = fs.readFileSync(
  "src/pages/home/sections/EngagementSection.jsx",
  "utf8",
);

assert.ok(
  sectionSource.includes(
    "?intent=listening",
  ),
);

assert.ok(
  sectionSource.includes(
    'id="engagement"',
  ),
);

assert.ok(
  sectionSource.includes(
    'aria-labelledby="engagement-heading"',
  ),
);

for (const step of stepIds) {
  assert.ok(
    sectionSource.includes(`"${step}"`),
  );
}

console.log("Strategic listening CTA intent configured: PASS");
console.log("Engagement section identity: PASS");
console.log("Engagement keys per language:", Object.keys(fr).length);

console.log("\nAll engagement foundation tests: PASS");
