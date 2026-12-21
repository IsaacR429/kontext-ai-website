import assert from "node:assert/strict";
import fs from "node:fs";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES,
} from "../src/i18n/index.js";

import {
  CONTACT_EMAIL,
  CONTACT_OPTIONS,
  CONTACT_FIELDS,
  resolveContactOption,
  getContactQuery,
} from "../src/data/contact.js";

import { PRODUCT_CATALOGUE } from "../src/data/products.js";
import { getProductContactTarget } from "../src/data/productNavigation.js";
import { getPagePath } from "../src/data/navigation.js";
import { buildContactDraft } from "../src/services/contactEmail.js";

await i18nReady;

assert.equal(CONTACT_OPTIONS.length, 4);
assert.equal(CONTACT_FIELDS.length, 8);

assert.equal(resolveContactOption("").id, "general");
assert.equal(resolveContactOption("?intent=listening").id, "listening");

for (const query of [
  "?intent=unknown",
  "?intent=demo",
  "?intent=demo&interest=kontextai",
  "?intent=demo&intent=listening",
  "?interest=__proto__&intent=demo",
]) {
  assert.equal(resolveContactOption(query).id, "general");
}

for (const option of CONTACT_OPTIONS) {
  assert.equal(
    resolveContactOption(getContactQuery(option.id)).id,
    option.id,
  );
}

assert.throws(() => getContactQuery("unknown"));

const sample = {
  firstName: "Test",
  lastName: "Visitor",
  organization: "Example",
  role: "",
  email: "test@example.com",
  country: "Burkina Faso",
  phone: "",
  message: "Test & validation #1?",
  consent: "on",
};

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "contact");
  const bundle = i18n.getResourceBundle(language, "contact");

  for (const option of CONTACT_OPTIONS) {
    assert.ok(bundle.intents[option.id].trim());
    assert.ok(bundle.prompts[option.id].trim());

    const draft = buildContactDraft(sample, option.id, t);

    assert.ok(draft.uri.startsWith(`mailto:${CONTACT_EMAIL}?`));
    assert.ok(draft.body.includes(sample.message));
    assert.ok(!draft.uri.includes("test@example.com"));
    assert.ok(draft.subject.includes(t(`intents.${option.id}`)));

    const url = new URL(draft.uri);
    assert.equal(url.searchParams.get("body"), draft.body);
    assert.equal(url.searchParams.get("subject"), draft.subject);
  }

  for (const field of CONTACT_FIELDS) {
    assert.ok(bundle.fields[field.id].trim());
  }

  for (const product of PRODUCT_CATALOGUE) {
    const target = getProductContactTarget(language, product.id);

    assert.equal(target.pathname, getPagePath(language, "contact"));
    assert.equal(resolveContactOption(target.search).id, product.id);
  }

  for (const invalid of [
    { email: "invalid" },
    { firstName: " " },
    { organization: "" },
    { consent: "" },
    { message: "x".repeat(1001) },
    { firstName: "Test\r\nInjected" },
  ]) {
    assert.throws(() =>
      buildContactDraft({ ...sample, ...invalid }, "general", t),
    );
  }
}

const source = fs.readFileSync(
  "src/pages/contact/ContactPage.jsx", "utf8",
);

const router = fs.readFileSync("src/app/router.jsx", "utf8");

assert.ok(source.includes("event.preventDefault()"));
assert.ok(source.includes("buildContactDraft"));
assert.ok(source.includes("href={activeDraft.uri}"));
assert.ok(source.includes("resolveContactOption(params)"));
assert.ok(!/<main\b|<h1\b/.test(source));
assert.ok(!/localStorage|sessionStorage|fetch\(/.test(source));
assert.match(router, /contact:\s*loadContactPage/);
assert.ok(router.includes("PRODUCT_CATALOGUE.map"));

console.log("Four engagement options: PASS");
console.log("Existing product contact targets: PASS");
console.log("Invalid query handling: PASS");
console.log("Bilingual contact content: PASS");
console.log("Required fields and consent validation: PASS");
console.log("Input limits and line-break validation: PASS");
console.log("Encoded email draft generation: PASS");
console.log("No automatic submission or browser persistence: PASS");
console.log("Dedicated Contact route: PASS");
console.log("All contact page tests: PASS");

{
  const contracts = [
  "CONTACT_OPTIONS.map",
  "CONTACT_FIELDS.filter",
  "resolveContactOption(params)",
  "getContactQuery(id)",
  "buildContactDraft(values, option.id, t)",
  "event.preventDefault()",
  "method=\"post\"",
  "onSubmit={prepareMessage}",
  "required={field.required}",
  "maxLength={field.max}",
  "name=\"consent\"",
  "href={activeDraft.uri}",
  "value={activeDraft.body}",
  "readOnly",
  "t(\"draftNotice\")",
  "t(\"privacyNotice\")",
  "t(\"copyHint\")",
  "role=\"alert\"",
  "role=\"status\"",
  "regional-pattern",
  "id=\"contact-form-heading\""
];
  for (const fragment of contracts) {
    assert.ok(source.includes(fragment), fragment);
  }
  for (const language of SUPPORTED_LANGUAGES) {
    const t = i18n.getFixedT(language, "contact");
    assert.notEqual(t("privacyNotice"), "privacyNotice");
    assert.ok(t("privacyNotice").trim());
  }
  assert.equal(CONTACT_OPTIONS.length, 4);
  assert.equal(CONTACT_FIELDS.length, 8);
  console.log("Compact contact presentation: PASS");
  console.log("Contextual engagement options preserved: PASS");
  console.log("Explicit bilingual email submission notice: PASS");
  console.log("Existing contact validation preserved: PASS");
}


assert.doesNotMatch(CONTACT_EMAIL, /balancemc/i);

for (const language of SUPPORTED_LANGUAGES) {
  const contactContent =
    i18n.getResourceBundle(language, "contact");

  assert.doesNotMatch(
    JSON.stringify(contactContent),
    /Balance Management|Balance Africa|balancemc/i
  );

  assert.ok(contactContent.consent.includes("KONTEXT AI"));
  assert.ok(contactContent.subject.includes("KONTEXT AI"));

  if (CONTACT_EMAIL.endsWith(".invalid")) {
    assert.match(
      contactContent.privacyNotice,
      /actuellement|currently/i
    );
  }
}

console.log("Independent KONTEXT AI contact identity: PASS");
console.log("Previous company contact excluded: PASS");
console.log("Temporary contact disclosure: PASS");
