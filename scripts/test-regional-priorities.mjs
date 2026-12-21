import fs from "node:fs";
import { EXPERTISE_CATALOGUE } from "../src/data/expertise.js";
import assert from "node:assert/strict";

import i18n, {
  i18nReady,
  SUPPORTED_LANGUAGES
} from "../src/i18n/index.js";

import {
  priorities,
  sources
} from "../src/data/regionalPriorities.js";

import { getProductPath } from "../src/data/productNavigation.js";

await i18nReady;

assert.equal(priorities.length, 6);
assert.equal(Object.keys(sources).length, 3);
assert.equal(new Set(priorities.map(item => item.id)).size, 6);

assert.ok(Object.isFrozen(priorities));
assert.ok(Object.isFrozen(sources));

for (const url of Object.values(sources)) {
  assert.equal(new URL(url).protocol, "https:");
}

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "home");
  const data = i18n.getResourceBundle(language, "home").priorities;

  assert.equal(Object.keys(data.items).length, 6);

  for (const priority of priorities) {
    const item = data.items[priority.id];

    assert.ok(item);

    if (priority.source) {
      assert.ok(sources[priority.source]);
    }

    for (const key of [
      "label",
      "title",
      "context",
      "challenge",
      "response",
      "first",
      "action"
    ]) {
      assert.ok(item[key].trim());

      assert.equal(
        t("priorities.items." + priority.id + "." + key),
        item[key]
      );
    }

    if (priority.kind === "product") {
      assert.ok(
        getProductPath(language, priority.target)
          .startsWith("/" + language + "/products/")
      );
    }
  }

  assert.match(data.items.paper.context, /2030/);
  assert.match(data.items.control.context, /2030/);
  assert.match(data.items.payments.response, /prototype/i);
  assert.match(data.items.invoice.context, /FEC/);
}

console.log("Six regional priorities: PASS");
console.log("Bilingual commercial positioning: PASS");
console.log("Official source registry: PASS");
console.log("GovKnowledge product destination: PASS");
console.log("PI-SPI prototype positioning: PASS");
console.log("Regulatory claims qualification: PASS");


const regionalComponent = fs.readFileSync(
  "src/pages/home/sections/RegionalPriorities.jsx",
  "utf8"
);

const homepage = fs.readFileSync(
  "src/pages/home/HomePage.jsx",
  "utf8"
);

assert.equal(
  homepage.split("<RegionalPriorities />").length,
  2
);

assert.ok(
  homepage.indexOf("<HeroSection />") <
  homepage.indexOf("<RegionalPriorities />")
);

assert.ok(
  homepage.indexOf("<RegionalPriorities />") <
  homepage.indexOf("<ExpertiseSection />")
);

for (const fragment of [
  "regional-priorities-heading",
  "priorities.map",
  "setSelectedId(priority.id)",
  "aria-expanded={active}",
  "aria-controls={panelId}",
  "aria-labelledby={buttonId}",
  "hidden={!active}",
  "sources[priority.source]",
  "getProductPath(language, priority.target)",
  "#expertise-",
  "focus-visible:outline-2",
  "motion-reduce:transition-none"
]) {
  assert.ok(
    regionalComponent.includes(fragment),
    fragment
  );
}

for (const priority of priorities) {
  if (priority.kind === "expertise") {
    assert.ok(
      EXPERTISE_CATALOGUE.some(
        item => item.id === priority.target
      )
    );
  }
}

console.log("Interactive regional priorities: PASS");
console.log("Homepage placement: PASS");
console.log("Accessible selection controls: PASS");
console.log("Responsive layout contracts: PASS");
console.log("Official references connected: PASS");
console.log("Canonical expertise targets: PASS");
