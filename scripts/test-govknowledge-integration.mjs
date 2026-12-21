import fs from "node:fs";
import assert from "node:assert/strict";

const read = file => fs.readFileSync(file, "utf8");

for (const language of ["fr", "en"]) {
  const dictionary = JSON.parse(
    read("src/i18n/locales/" + language + "/products.json")
  );

  const integration =
    dictionary.govknowledge.commercial.integration;

  const { systems, information, workflows } =
    integration.principles;

  assert.equal(
    Object.keys(integration.principles).length,
    3
  );

  assert.equal(
    integration.title,
    language === "fr"
      ? "Nous ne remplaçons pas. Nous connectons."
      : "We don't replace. We connect."
  );

  assert.match(systems.title, /papier|paper/i);
  assert.match(systems.description, /Capture Hub/);
  assert.match(systems.description, /GovKnowledge/);

  assert.match(
    systems.description,
    /numérisation|digitization/i
  );

  assert.match(
    information.title + " " + information.description,
    /GED|document management system/i
  );

  assert.match(
    information.description,
    /droits d’accès|access permissions/i
  );

  assert.match(
    information.description,
    /étudions|assess/i
  );

  assert.match(workflows.title, /applications/i);

  assert.match(
    workflows.description,
    /autorisées|authorized/i
  );

  assert.match(
    workflows.description,
    /responsabilité|responsibility/i
  );

  assert.match(
    workflows.description,
    /validations|approvals/i
  );

  assert.match(
    integration.qualification,
    /évaluation|assessing/i
  );

  assert.match(
    integration.qualification,
    /sécurité|security/i
  );

  for (const card of [systems, information, workflows]) {
    assert.ok(card.title.trim().length > 10);
    assert.ok(card.description.trim().length > 60);
    assert.ok(card.description.split(/\s+/).length <= 55);
  }

  assert.doesNotMatch(
    JSON.stringify(integration),
    /Package [A-E]\b|Pack [A-E]\b|100\s*%|guaranteed integration/i
  );
}

const commercial = read(
  "src/pages/products/govknowledge/GovKnowledgeCommercial.jsx"
);

const details = read(
  "src/pages/products/govknowledge/GovKnowledgeDetails.jsx"
);

assert.ok(commercial.includes("integrationIds.map"));

assert.ok(
  commercial.includes('id="govknowledge-integration"')
);

assert.ok(
  commercial.includes('href="#govknowledge-governance"')
);

assert.ok(
  commercial.includes('href="#govknowledge-measurement"')
);

assert.equal(
  details.split("<IntegrationPositioning t={t} />").length,
  2
);

const integrationPosition =
  details.indexOf("<IntegrationPositioning");

const demonstrationPosition =
  details.indexOf("<DemonstrationPreview");

assert.ok(integrationPosition >= 0);
assert.ok(demonstrationPosition > integrationPosition);

console.log("Three customer environments: PASS");
console.log("Paper archive positioning: PASS");
console.log("Existing document management: PASS");
console.log("Authorized application integration: PASS");
console.log("Human approval responsibility: PASS");
console.log("Security assessment qualification: PASS");
console.log("Commercial packages excluded: PASS");
console.log("Existing navigation preserved: PASS");
console.log("Integration before demonstration: PASS");
