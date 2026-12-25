import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  CORPORATE_VALUES,
  TEAM_MEMBERS,
  isTeamProfilePublished,
} from "../src/data/about.js";

import { getPagePath } from "../src/data/navigation.js";
import { getInitiative } from "../src/data/initiatives.js";

await i18nReady;

assert.deepEqual(
  CORPORATE_VALUES.map((value) => value.id),
  ["integrity", "reliability", "equality", "adaptability"],
);

assert.ok(Object.isFrozen(CORPORATE_VALUES));

for (const entry of [
  ...CORPORATE_VALUES,
]) {
  assert.ok(Object.isFrozen(entry));
}

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    return typeof value === "object" && value !== null
      ? flatten(value, fullKey)
      : [[fullKey, value]];
  });
}

const dictionaries = {};

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "about");
  const entries = flatten(i18n.getResourceBundle(language, "about"));

  assert.equal(entries.length, 35);
  dictionaries[language] = entries.map(([key]) => key).sort();

  for (const [key, value] of entries) {
    assert.equal(typeof value, "string");
    assert.ok(value.trim());
    assert.equal(t(key), value);
  }

  for (const value of CORPORATE_VALUES) {
    assert.notEqual(t(value.titleKey), value.titleKey);
    assert.notEqual(t(value.descriptionKey), value.descriptionKey);
  }

  assert.equal(getPagePath(language, "about"), `/${language}/about`);
  assert.equal(getPagePath(language, "contact"), `/${language}/contact`);
}

assert.deepEqual(dictionaries.fr, dictionaries.en);

const fr = i18n.getResourceBundle("fr", "about");

assert.equal(fr.values.items.integrity.title, "Int\u00e9grit\u00e9");
assert.equal(fr.values.items.equality.title, "\u00c9galit\u00e9");
assert.ok(fr.presence.regionDescription.includes("Burkina Faso"));

const page = fs.readFileSync("src/pages/about/AboutPage.jsx", "utf8");
const router = fs.readFileSync("src/app/router.jsx", "utf8");
const intro = fs.readFileSync(
  "src/components/sections/InitiativeIntro.jsx",
  "utf8",
);

assert.equal(getInitiative("kontextai").id, "kontextai");
assert.ok(page.includes("<PageIntro"));
assert.ok(!/<main\b|<h1\b/.test(page));
assert.ok(page.includes("CORPORATE_VALUES.map"));
assert.ok(!page.includes("INTERNATIONAL_LOCATIONS"));
assert.ok(page.includes("assets/images/about/regional-collaboration.webp"));
assert.ok(page.includes("source && !failed"));
assert.ok(page.includes("hash: `#initiative-${initiative.id}`"));
assert.ok(intro.includes('id={`initiative-${initiative.id}`}'));
assert.ok(page.includes('search: "?intent=listening"'));
assert.match(router, /about:\s*loadAboutPage/);
assert.match(router, /approach:\s*loadApproachPage/);
assert.ok(router.includes("PRODUCT_CATALOGUE.map"));

console.log("Four original corporate values: PASS");
console.log("Inherited international offices excluded: PASS");
console.log("Bilingual corporate content: PASS");
console.log("Regional collaboration media preserved: PASS");
console.log("Existing initiative and approach destinations: PASS");
console.log("Dedicated About route: PASS");
console.log("Existing routing preserved: PASS");
console.log("About translation keys per language: 35");
console.log("All About page tests: PASS");



assert.equal(TEAM_MEMBERS.length, 4);
assert.ok(Object.isFrozen(TEAM_MEMBERS));

assert.deepEqual(
  TEAM_MEMBERS.map(member => member.id),
  ["member-01", "member-02", "member-03", "member-04"]
);

assert.deepEqual(
  TEAM_MEMBERS.map(member => member.name),
  ["Isaac R.", "Gemael T.", "Shailendra M.", "Kaushal R."]
);

for (const member of TEAM_MEMBERS) {
  assert.ok(Object.isFrozen(member));
  assert.ok(Object.isFrozen(member.fr));
  assert.ok(Object.isFrozen(member.en));

  assert.equal(member.imageName, member.id + ".webp");
  assert.equal(typeof member.name, "string");
  assert.equal(typeof member.published, "boolean");
  assert.equal(member.published, true);

  assert.match(member.name, /^[A-Za-z]+ [A-Z][.]$/);

  for (const language of ["fr", "en"]) {
    for (const field of ["role", "experience", "expertise"]) {
      assert.equal(typeof member[language][field], "string");
      assert.ok(member[language][field].trim().length > 0);
    }
  }

  assert.equal(isTeamProfilePublished(member), true);
}

assert.equal(
  TEAM_MEMBERS.filter(isTeamProfilePublished).length,
  4
);

console.log("Four complete bilingual profiles: PASS");
console.log("Surname initials preserved: PASS");
console.log("All four profiles eligible for publication: PASS");

const completeProfile = {
  name: "Test profile",
  published: true,
  fr: {
    role: "Test",
    experience: "Test",
    expertise: "Test",
  },
  en: {
    role: "Test",
    experience: "Test",
    expertise: "Test",
  },
};

assert.equal(isTeamProfilePublished(completeProfile), true);

assert.equal(
  isTeamProfilePublished({
    ...completeProfile,
    published: false
  }),
  false
);

assert.equal(
  isTeamProfilePublished({
    ...completeProfile,
    name: ""
  }),
  false
);

assert.equal(
  isTeamProfilePublished({
    ...completeProfile,
    en: { ...completeProfile.en, experience: "" }
  }),
  false
);

const teamSource = fs.readFileSync(
  "src/pages/about/AboutTeam.jsx",
  "utf8"
);

for (const fragment of [
  "import.meta.env.DEV",
  "TEAM_MEMBERS.filter(isTeamProfilePublished)",
  "members.length === 0",
  "members.map",
  "assets/images/team/*.webp",
  "source && !failed",
  "if ((!source || failed) && !draft)",
  "member.name",
  "content.role",
  "content.experience",
  "content.expertise",
  "sm:grid-cols-2 lg:gap-6",
]) {
  assert.ok(teamSource.includes(fragment), fragment);
}

const presencePosition = page.indexOf('id="locations"');
const teamPosition = page.indexOf("<AboutTeam");
const initiativePosition = page.indexOf(
  'aria-labelledby="about-initiative-heading"'
);

assert.ok(presencePosition >= 0);
assert.ok(teamPosition > presencePosition);
assert.ok(initiativePosition > teamPosition);

for (const language of SUPPORTED_LANGUAGES) {
  const teamContent =
    i18n.getResourceBundle(language, "about").team;

  assert.equal(flatten(teamContent).length, 10);
}

assert.equal(
  fr.team.eyebrow,
  "Notre \u00e9quipe"
);

assert.equal(
  fr.team.experienceLabel,
  "Exp\u00e9rience professionnelle"
);

console.log("Four configurable team profiles: PASS");
console.log("Bilingual professional profile structure: PASS");
console.log("Optional portrait fallback: PASS");
console.log("Incomplete production profiles excluded: PASS");
console.log("Team connected to existing About page: PASS");


assert.ok(!page.includes("AboutCredibility"));
assert.ok(!page.includes("CLIENT_TESTIMONIALS"));
assert.ok(!page.includes("evidence:caseStudy"));
assert.ok(!page.includes("evidence:testimonials"));
assert.ok(!page.includes("#client-testimonials"));
assert.ok(!page.includes("#international-experience"));
assert.ok(!page.includes("$500K+"));

assert.ok(page.includes("<AboutTeam"));

console.log("Independent company presentation: PASS");
console.log("Inherited testimonials excluded: PASS");
console.log("Inherited case study excluded: PASS");
console.log("Technical team retained: PASS");




assert.ok(
  fs.statSync(
    "src/assets/branding/initiatives/kontextai-logo.webp"
  ).size > 0
);

for (const fragment of [
  "initiative.logoPath",
  "initiativeLogo",
  "assets/branding/initiatives/*.webp",
  "alt={initiative.name}",
  't("products:initiatives.kontextai.eyebrow")',
]) {
  assert.ok(page.includes(fragment), fragment);
}

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "products");

  assert.notEqual(
    t("initiatives.kontextai.eyebrow"),
    "initiatives.kontextai.eyebrow"
  );
}

const aboutClosingSource = page.slice(
  page.indexOf('aria-labelledby="about-contact-heading"')
);

assert.ok(aboutClosingSource.includes("regional-pattern"));
assert.ok(aboutClosingSource.includes("py-8 text-white lg:py-12"));
assert.ok(aboutClosingSource.includes('search: "?intent=listening"'));
assert.ok(aboutClosingSource.includes('variant="secondary"'));

console.log("Branded About initiative: PASS");
console.log("Canonical initiative identity preserved: PASS");
console.log("Existing initiative translations reused: PASS");
console.log("Compact regional closing CTA: PASS");


const regionalRegistry = fs.readFileSync(
  "src/data/about.js",
  "utf8"
);

assert.ok(!regionalRegistry.includes("INTERNATIONAL_LOCATIONS"));
assert.ok(!page.includes("LocationCard"));
assert.ok(!page.includes("location.photoCredit"));
assert.ok(page.includes("<RegionalPresence"));
assert.ok(page.includes("regional-collaboration.webp"));
assert.ok(page.includes("source && !failed"));

for (const language of SUPPORTED_LANGUAGES) {
  const about = i18n.getResourceBundle(language, "about");

  assert.equal(Object.keys(about.presence).length, 4);

  assert.ok(about.presence.title.includes("Burkina Faso"));

  assert.match(
    about.presence.description,
    /Afrique de l|West Africa/u
  );

  assert.match(
    about.presence.description,
    /r\u00e9glementaires|regulatory/u
  );

  assert.doesNotMatch(
    JSON.stringify(about),
    /Balance Management|Balance MC|Noida|Mohali|Edmonton/i
  );

  assert.ok(!Object.hasOwn(about.presence, "regions"));
  assert.ok(!Object.hasOwn(about.presence, "photoContext"));
}

console.log("Burkina Faso positioning: PASS");
console.log("West African regional positioning: PASS");
console.log("Regulatory awareness: PASS");
console.log("Inherited company references excluded: PASS");
console.log("Regional image fallback preserved: PASS");
