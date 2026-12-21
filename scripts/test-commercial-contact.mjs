import fs from "node:fs";
import assert from "node:assert/strict";

import {
  validateContact,
  buildContactDraft
} from "../src/services/contactEmail.js";

import {
  CONTACT_FIELDS,
  CONTACT_OPTIONS
} from "../src/data/contact.js";

const sample = {
  firstName: "Test",
  lastName: "Visitor",
  organization: "Example",
  email: "visitor@example.com",
  country: "Burkina Faso",
  role: "",
  phone: "",
  message: "Projet de numérisation\nArchives administratives",
  consent: "on"
};

assert.equal(CONTACT_FIELDS.length, 8);
assert.equal(CONTACT_OPTIONS.length, 4);

for (const option of CONTACT_OPTIONS) {

  const result = validateContact(sample, option.id);

  assert.equal(result.option.id, option.id);
  assert.equal(result.clean.country, "Burkina Faso");
  assert.equal(result.clean.message, sample.message);

  const draft = buildContactDraft(
    sample,
    option.id,
    key => key
  );

  assert.ok(draft.body.includes(sample.message));
}

for (const invalid of [
  { firstName: " " },
  { firstName: "Test\r\nInjected" },
  { organization: "Example\u0000Company" },
  { email: "invalid" },
  { email: "test@example.com\n" },
  { email: "test@example.com,other@example.com" },
  { email: ["test@example.com"] },
  { message: {} },
  { message: "x".repeat(1001) },
  { country: "" },
  { consent: "off" },
  { phone: "1".repeat(41) }
]) {
  assert.throws(() =>
    validateContact({ ...sample, ...invalid }, "general")
  );
}

assert.throws(() => validateContact(sample, "unknown"));

const safe = validateContact(
  {
    ...sample,
    recipient: "unexpected@example.com",
    subject: "Unexpected subject"
  },
  "general"
);

assert.ok(!Object.hasOwn(safe.clean, "recipient"));
assert.ok(!Object.hasOwn(safe.clean, "subject"));

for (const language of ["fr", "en"]) {

  const content = JSON.parse(
    fs.readFileSync(
      "src/i18n/locales/" + language + "/contact.json",
      "utf8"
    )
  );

  assert.match(content.intents.govknowledge, /GovKnowledge/);
  assert.match(content.intents.kontextai, /Capture Hub/);
  assert.match(content.consent, /KONTEXT AI/);
  assert.equal(Object.keys(content.intents).length, 4);
  assert.equal(Object.keys(content.fields).length, 8);

  assert.match(
    content.draftNotice,
    /Aucun message|No message/i
  );

  assert.match(
    content.privacyNotice,
    /actuellement|currently/i
  );
}

const page = fs.readFileSync(
  "src/pages/contact/ContactPage.jsx",
  "utf8"
);

assert.equal(
  page.split('!CONTACT_EMAIL.endsWith(".invalid")').length,
  3
);

assert.ok(page.includes("value={activeDraft.body}"));

console.log("Four commercial contact options: PASS");
console.log("Reusable contact validation: PASS");
console.log("Invalid field types rejected: PASS");
console.log("Unauthorized recipient fields excluded: PASS");
console.log("Consent required: PASS");
console.log("Multiline message preserved: PASS");
console.log("Unavailable email links hidden: PASS");
console.log("Bilingual delivery disclosure: PASS");
