import assert from "node:assert/strict";
import fs from "node:fs";

for (const language of ["fr", "en"]) {

  const about = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/about.json",
      "utf8"
    )
  );

  assert.match(about.page.description, /KONTEXT AI/);

  assert.match(
    about.page.title,
    /intelligence artificielle|artificial intelligence/i
  );

  assert.match(
    about.page.title,
    /Afrique de l’Ouest|West Africa/i
  );

  assert.match(
    about.identity.description,
    /services financiers|financial services/i
  );

  assert.match(
    about.identity.description,
    /architecture/i
  );

  assert.match(
    about.vision.description,
    /compétences locales|local expertise/i
  );

  assert.match(about.presence.title, /Burkina Faso/);

  assert.match(
    about.presence.description,
    /réglementaires|regulatory/i
  );

  assert.match(
    about.presence.regionDescription,
    /équipes locales|local teams/i
  );

  assert.equal(
    Object.keys(about.values.items).length,
    4
  );

  assert.match(
    about.values.items.integrity.description,
    /limites|limitations/i
  );

  assert.match(
    about.values.items.reliability.description,
    /tester|test/i
  );

  assert.match(
    about.initiative.description,
    /GovKnowledge/
  );

  assert.match(
    about.initiative.description,
    /Capture Hub/
  );

  assert.match(
    about.initiative.description,
    /analyser|analyze/i
  );

  assert.match(
    about.initiative.description,
    /décisions|decisions/i
  );

  assert.match(
    about.initiative.description,
    /droits d’accès|access permissions/i
  );

  assert.doesNotMatch(
    JSON.stringify(about),
    /Balance Management|Balance MC|Northframe|CORIS|Yennenga/i
  );
}

console.log("Independent KONTEXT AI identity: PASS");
console.log("West African positioning: PASS");
console.log("Burkina Faso starting point: PASS");
console.log("Local skills development: PASS");
console.log("Four corporate values: PASS");
console.log("GovKnowledge institutional intelligence: PASS");
console.log("Capture Hub positioning: PASS");
console.log("Independent credibility preserved: PASS");
