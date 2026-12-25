import assert from "node:assert/strict";
import fs from "node:fs";

import {
  CONTACT_EMAIL,
  CONTACT_OPTIONS,
  CONTACT_FIELDS,
  resolveContactOption,
  getContactQuery,
} from "../src/data/contact.js";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

await i18nReady;

const page = fs.readFileSync(
  "src/pages/contact/ContactPage.jsx",
  "utf8",
);

assert.equal(CONTACT_OPTIONS.length, 4);
assert.equal(CONTACT_FIELDS.length, 8);

for (const option of CONTACT_OPTIONS) {
  const query = getContactQuery(option.id);

  assert.equal(
    resolveContactOption(new URLSearchParams(query)).id,
    option.id,
  );
}

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "contact");

  const content = i18n.getResourceBundle(
    language,
    "contact",
  );

  const safeguards = content.safeguards;

  assert.ok(safeguards);

  assert.deepEqual(
    Object.keys(safeguards.guidance).sort(),
    CONTACT_OPTIONS.map((option) => option.id).sort(),
  );

  assert.deepEqual(
    Object.keys(safeguards.process).sort(),
    ["discuss", "next", "understand"],
  );

  for (const id of ["understand", "discuss", "next"]) {
    assert.ok(safeguards.process[id].title.length > 5);
    assert.ok(safeguards.process[id].description.length > 30);

    assert.equal(
      t("safeguards.process." + id + ".title"),
      safeguards.process[id].title,
    );
  }

  for (const option of CONTACT_OPTIONS) {
    const guidance = safeguards.guidance[option.id];

    assert.ok(guidance.length > 30);

    assert.equal(
      t("safeguards.guidance." + option.id),
      guidance,
    );
  }

  assert.equal(
    new Set(Object.values(safeguards.guidance)).size,
    4,
  );

  assert.match(
    safeguards.securityDescription,
    /confidentiel|confidential/i,
  );

  assert.match(
    safeguards.securityDescription,
    /citoyens|citizens/i,
  );

  assert.match(
    safeguards.securityDescription,
    /mot de passe|password/i,
  );

  assert.match(
    safeguards.secureExchange,
    /préalable|in advance/i,
  );

  assert.match(
    safeguards.reviewReminder,
    /sensible|sensitive/i,
  );

  assert.match(
    safeguards.draftOnly,
    /aucun envoi|does not send/i,
  );

  assert.doesNotMatch(
    JSON.stringify(safeguards),
    /24 hours|48 hours|24 heures|48 heures|guaranteed response|réponse garantie/i,
  );
}

for (const fragment of [
  "function ContactProcess(",
  "function ContactConfidentiality(",
  "CONTACT_OPTIONS.map",
  'type="radio"',
  'name="engagement"',
  "checked={option.id === entry.id}",
  "changeOption(entry.id)",
  "peer-focus-visible:",
  "sm:grid-cols-2",
  'id="contact-confidentiality"',
  'id="contact-inquiry-guidance"',
  'aria-describedby="contact-confidentiality contact-inquiry-guidance"',
  'aria-live="polite"',
  "safeguards.securityDescription",
  "safeguards.secureExchange",
  "safeguards.reviewReminder",
  "safeguards.draftOnly",
  "buildContactDraft(values, option.id, t)",
  "event.preventDefault()",
  'name="consent"',
  "value={activeDraft.body}",
]) {
  assert.ok(page.includes(fragment), fragment);
}

const notice = page.indexOf(
  "<ContactConfidentiality t={t} />",
);

const message = page.indexOf('name="message"');

assert.ok(notice >= 0);
assert.ok(message > notice);

assert.ok(!page.includes("<select"));

assert.doesNotMatch(
  page,
  /localStorage|sessionStorage|fetch\(|XMLHttpRequest|navigator\.sendBeacon|type="file"/,
);

if (CONTACT_EMAIL.endsWith(".invalid")) {
  assert.equal(
    page.split('!CONTACT_EMAIL.endsWith(".invalid")').length,
    3,
  );
}

console.log("Four contextual inquiry options: PASS");
console.log("Existing product preselection: PASS");
console.log("Existing pilot listening intent: PASS");
console.log("Bilingual confidentiality notice: PASS");
console.log("Personal and confidential data warning: PASS");
console.log("Secure exchange qualification: PASS");
console.log("Three engagement steps: PASS");
console.log("Responsive inquiry selection source contract: PASS");
console.log("Keyboard selection source contract: PASS");
console.log("Draft-only disclosure: PASS");
console.log("Sensitive information review reminder: PASS");
console.log("No automatic transmission introduced: PASS");
console.log("No guaranteed response time: PASS");
