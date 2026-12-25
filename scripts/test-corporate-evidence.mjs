
import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

const read = file => fs.readFileSync(file, "utf8");

const home = read("src/pages/home/HomePage.jsx");
const about = read("src/pages/about/AboutPage.jsx");

const obsoleteFiles = [
  "src/data/corporateEvidence.js",
  "src/components/sections/CorporateEvidence.jsx",
  "src/i18n/locales/fr/evidence.json",
  "src/i18n/locales/en/evidence.json",
];

for (const file of obsoleteFiles) {
  assert.equal(fs.existsSync(file), false, file);
}

const excluded = [
  "FeaturedCaseStudySection",
  "ClientTestimonialsSection",
  "AboutCredibility",
  "CLIENT_TESTIMONIALS",
  "CorporateEvidence",
  "evidence:caseStudy",
  "evidence:testimonials",
  "$500K+",
];

for (const source of [home, about]) {
  for (const term of excluded) {
    assert.ok(!source.includes(term), term);
  }
}

const order = [
  "<HeroSection",
  "<InstitutionalTrustSection",
  "<RegionalPriorities",
  "<ExpertiseSection",
  "<SectorsSection",
  "<InitiativeIntro",
  "<GovKnowledgeSection",
  "<KontextAISection",
  "<TransformationSection",
  "<CommitmentSection",
  "<EngagementSection",
];

let previous = -1;

for (const component of order) {
  const position = home.indexOf(component);
  assert.ok(position > previous, component);
  previous = position;
}

for (const language of SUPPORTED_LANGUAGES) {
  assert.equal(
    i18n.hasResourceBundle(language, "evidence"),
    false,
  );

  const dictionary =
    i18n.getResourceBundle(language, "home");

  assert.ok(dictionary.hero.description.includes("Burkina Faso"));

  for (const namespace of [
    "home", "about", "common", "products",
    "sectors", "expertise", "approach", "contact",
  ]) {
    const content = JSON.stringify(
      i18n.getResourceBundle(language, namespace)
    );

    for (const term of [
      "Rohit Kumar",
      "Avinash Johri",
      "Arvind Sukhija",
      "$500K+",
      "CIS Implementation",
    ]) {
      assert.ok(!content.includes(term), term);
    }
  }
}

assert.ok(about.includes("<AboutTeam"));

console.log("Independent corporate identity: PASS");
console.log("Legacy evidence files excluded: PASS");
console.log("Inherited testimonials excluded: PASS");
console.log("Inherited CIS case study excluded: PASS");
console.log("Eleven homepage sections ordered: PASS");
console.log("Burkina Faso positioning: PASS");
console.log("Technical team preserved: PASS");
console.log("All independent credibility tests: PASS");
