import assert from "node:assert/strict";
import fs from "node:fs";

import {
  DELIVERY_STAGES,
  DELIVERY_PRINCIPLES,
  getDeliveryStage,
} from "../src/data/approach.js";

import { getPagePath } from "../src/data/navigation.js";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

const expectedIds = [
  "listening",
  "assessment",
  "design",
  "validation",
  "implementation",
  "autonomy",
];

assert.deepEqual(
  DELIVERY_STAGES.map((stage) => stage.id),
  expectedIds,
);

assert.ok(Object.isFrozen(DELIVERY_STAGES));
assert.equal(DELIVERY_PRINCIPLES.length, 4);
assert.throws(() => getDeliveryStage("unknown"));

const pageKeys = [
  "title",
  "description",
  "methodologyTitle",
  "methodologyDescription",
  "outcomeLabel",
  "principlesTitle",
  "principlesDescription",
  "strategyLink",
  "closingTitle",
  "closingDescription",
];

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "approach");
  const bundle = i18n.getResourceBundle(language, "approach");

  assert.deepEqual(
    Object.keys(bundle.page).sort(),
    [...pageKeys].sort(),
  );

  assert.deepEqual(
    Object.keys(bundle.methodology).sort(),
    [...expectedIds].sort(),
  );

  const keys = pageKeys.map((key) => `page.${key}`);

  for (const [index, stage] of DELIVERY_STAGES.entries()) {
    assert.ok(Object.isFrozen(stage));
    assert.equal(getDeliveryStage(stage.id), stage);
    assert.equal(stage.number, String(index + 1).padStart(2, "0"));

    assert.deepEqual(
      Object.keys(bundle.methodology[stage.id]).sort(),
      ["description", "outcome", "title"],
    );

    keys.push(
      stage.titleKey,
      stage.descriptionKey,
      stage.outcomeKey,
    );
  }

  assert.equal(keys.length, 28);

  for (const key of keys) {
    assert.notEqual(t(key), key);
    assert.ok(t(key).trim());
  }

  assert.equal(getPagePath(language, "approach"), `/${language}/approach`);
  assert.equal(getPagePath(language, "expertise"), `/${language}/expertise`);
  assert.equal(getPagePath(language, "contact"), `/${language}/contact`);
}

const fr = i18n.getResourceBundle("fr", "approach");

assert.match(fr.methodology.listening.title, /\u00c9coute/u);
assert.match(fr.methodology.autonomy.title, /comp\u00e9tences/u);

const page = fs.readFileSync(
  "src/pages/approach/ApproachPage.jsx",
  "utf8",
);

const router = fs.readFileSync("src/app/router.jsx", "utf8");

const expertise = fs.readFileSync(
  "src/pages/expertise/ExpertisePage.jsx",
  "utf8",
);

const pillars = fs.readFileSync(
  "src/components/sections/StrategicPillars.jsx",
  "utf8",
);

assert.ok(page.includes("<PageIntro"));
assert.ok(!/<main\b|<h1\b/.test(page));
assert.ok(page.includes("DELIVERY_STAGES.map"));
assert.ok(page.includes("DELIVERY_PRINCIPLES.map"));
assert.ok(page.includes('hash: "#strategic-pillars"'));
assert.ok(expertise.includes("<StrategicPillars"));
assert.ok(pillars.includes('id = "strategic-pillars"'));
assert.ok(page.includes('search: "?intent=listening"'));
assert.match(router, /approach:\s*loadApproachPage/);
assert.ok(router.includes("<DevelopmentSection pageId={page.id} />"));
assert.ok(router.includes("PRODUCT_CATALOGUE.map"));

console.log("Six canonical delivery stages: PASS");
console.log("Six expected delivery outcomes: PASS");
console.log("Existing delivery principles reused: PASS");
console.log("Bilingual approach content: PASS");
console.log("Strategic pillar navigation configured: PASS");
console.log("Strategic listening contact intent: PASS");
console.log("Existing product routing preserved: PASS");
console.log("New translation keys per language: 28");
console.log("All approach page tests: PASS");


{
  assert.ok(page.includes('mediaId="approach"'));

  const intro = page.slice(
    page.indexOf("<PageIntro"),
    page.indexOf("<DeliveryMethodology")
  );

  assert.ok(intro.includes("compact"));

  for (const file of [
    "src/assets/video/page-intros/approach-hero.mp4",
    "src/assets/video/page-intros/approach-hero.webp"
  ]) {
    assert.ok(fs.statSync(file).size > 0, file);
  }

  console.log("Approach video hero: PASS");
  console.log("Static poster available: PASS");
  console.log("Compact shared page introduction: PASS");
}

{
  const methodologyContracts = [
  "mediaId=\"approach\"",
  "DELIVERY_STAGES.map",
  "DELIVERY_PRINCIPLES.map",
  "useLocation()",
  "useState(null)",
  "selectStage(stage)",
  "id={\"delivery-\" + stage.id}",
  "location.hash === \"#delivery-\" + stage.id",
  "aria-pressed={active}",
  "aria-controls=\"delivery-stage-detail\"",
  "id=\"delivery-stage-detail\"",
  "aria-live=\"polite\"",
  "t(selectedStage.titleKey)",
  "t(selectedStage.descriptionKey)",
  "t(selectedStage.outcomeKey)",
  "t(\"page.outcomeLabel\")",
  "disabled={selectedIndex === 0}",
  "disabled={selectedIndex === DELIVERY_STAGES.length - 1}",
  "hash: \"#strategic-pillars\"",
  "search: \"?intent=listening\""
];
  for (const fragment of methodologyContracts) {
    assert.ok(page.includes(fragment), fragment);
  }
  console.log("Interactive delivery methodology: PASS");
  console.log("Canonical stage descriptions and outcomes: PASS");
  console.log("Existing stage anchors preserved: PASS");
  console.log("Keyboard and selection source contracts: PASS");
}

{
  const principles = page.slice(
    page.indexOf("function DeliveryPrinciples("),
    page.indexOf("export default function ApproachPage()")
  );
  const contracts = [
  "id=\"delivery-principles\"",
  "id=\"delivery-principles-heading\"",
  "t(\"page.principlesTitle\")",
  "t(\"page.principlesDescription\")",
  "DELIVERY_PRINCIPLES.map",
  "principle.number",
  "t(principle.titleKey)",
  "t(principle.descriptionKey)",
  "sm:grid-cols-2 xl:grid-cols-4",
  "border-t-2 border-[var(--bmc-africa-gold)]",
  "getPagePath(language, \"expertise\")",
  "hash: \"#strategic-pillars\"",
  "t(\"page.strategyLink\")"
];
  for (const fragment of contracts) {
    assert.ok(principles.includes(fragment), fragment);
  }
  assert.equal(DELIVERY_PRINCIPLES.length, 4);
  console.log("Unified delivery principles: PASS");
  console.log("Four canonical principles retained: PASS");
  console.log("Responsive editorial layout: PASS");
  console.log("Strategic priorities destination preserved: PASS");
}

{
  const contracts = [
  "mediaId=\"approach\"",
  "DELIVERY_STAGES.map",
  "DELIVERY_PRINCIPLES.map",
  "t(selectedStage.outcomeKey)",
  "<InstitutionalCommitment t={t} />",
  "id=\"institutional-commitment\"",
  "t(\"commitment.eyebrow\")",
  "t(\"commitment.title\")",
  "t(\"commitment.description\")",
  "t(\"commitment.statement\")",
  "hash: \"#strategic-pillars\"",
  "search: \"?intent=listening\"",
  "t(\"common:actions.listeningSession\")",
  "variant=\"secondary\""
];
  for (const fragment of contracts) {
    assert.ok(page.includes(fragment), fragment);
  }
  const commitmentPosition = page.indexOf("<InstitutionalCommitment");
  assert.ok(commitmentPosition > page.indexOf("<DeliveryPrinciples"));
  assert.ok(commitmentPosition < page.indexOf('aria-labelledby="approach-contact-heading"'));
  const closing = page.slice(page.indexOf('aria-labelledby="approach-contact-heading"'));
  assert.ok(closing.includes("regional-pattern"));
  assert.ok(closing.includes("py-8 text-white lg:py-12"));
  assert.ok(closing.includes('theme="dark"'));
  console.log("Institutional commitment presentation: PASS");
  console.log("Existing bilingual commitment reused: PASS");
  console.log("Compact regional closing CTA: PASS");
  console.log("Strategic listening destination preserved: PASS");
}
