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

assert.equal(priorities.length, 8);
assert.equal(Object.keys(sources).length, 5);
assert.equal(new Set(priorities.map(item => item.id)).size, 8);

assert.ok(Object.isFrozen(priorities));
assert.ok(Object.isFrozen(sources));

for (const url of Object.values(sources)) {
  assert.equal(new URL(url).protocol, "https:");
}

for (const language of SUPPORTED_LANGUAGES) {
  const t = i18n.getFixedT(language, "home");
  const data = i18n.getResourceBundle(language, "home").priorities;

  assert.equal(Object.keys(data.items).length, 8);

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

console.log("Eight regional priorities: PASS");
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

assert.deepEqual(
  priorities.map(item => item.id),
  [
    "paper",
    "services",
    "procurement",
    "control",
    "ai",
    "payments",
    "invoice",
    "recovery",
  ],
);

assert.equal(
  new URL(sources.relance).hostname,
  "gouvernement.gov.bf",
);

assert.equal(
  new URL(sources.arcop).hostname,
  "arcop.bf",
);

assert.match(sources.relance, /RELANCE\.pdf$/);
assert.match(sources.arcop, /la-loi-005-et-ses-textes/);

const publicServices = priorities.find(
  item => item.id === "services",
);

const procurement = priorities.find(
  item => item.id === "procurement",
);

assert.equal(publicServices.source, "relance");
assert.equal(publicServices.kind, "expertise");
assert.equal(publicServices.target, "modernization");

assert.equal(procurement.source, "arcop");
assert.equal(procurement.kind, "product");
assert.equal(procurement.target, "govknowledge");

for (const language of SUPPORTED_LANGUAGES) {
  const data = i18n.getResourceBundle(
    language,
    "home",
  ).priorities;

  const servicesItem = data.items.services;
  const procurementItem = data.items.procurement;

  assert.match(servicesItem.context, /RELANCE/);
  assert.match(servicesItem.context, /2026/);
  assert.match(servicesItem.context, /2030/);

  assert.match(
    servicesItem.response,
    /applications/i,
  );

  assert.match(
    servicesItem.first,
    /mesurez|measure/i,
  );

  assert.match(
    procurementItem.context,
    /005-2024\/ALT/,
  );

  assert.match(
    procurementItem.context,
    /2024-1748/,
  );

  assert.match(
    procurementItem.response,
    /GovKnowledge/,
  );

  assert.match(
    procurementItem.response,
    /responsabilité|responsibility/i,
  );

  assert.match(
    procurementItem.response,
    /sources/i,
  );

  assert.match(
    procurementItem.first,
    /fictif|fictional/i,
  );

  assert.match(data.arcop, /ARCOP/);
  assert.match(data.relance, /RELANCE/);

  for (const priority of priorities) {
    if (priority.source) {
      assert.ok(
        data[priority.source]?.trim(),
        "Missing source label: " + priority.source,
      );
    }
  }

  assert.doesNotMatch(
    JSON.stringify([
      servicesItem,
      procurementItem,
    ]),
    /approved by the government|agréé par le gouvernement|guaranteed compliance|conformité garantie/i,
  );
}

assert.ok(regionalComponent.includes("services: ("));
assert.ok(regionalComponent.includes("procurement: ("));

assert.ok(
  regionalComponent.includes(
    '"--priority-count": priorities.length',
  ),
);

assert.ok(
  regionalComponent.includes("lg:row-span-full"),
);

assert.ok(
  regionalComponent.includes(
    "repeat(var(--priority-count),max-content)",
  ),
);

assert.ok(!regionalComponent.includes("lg:row-[1/_7]"));

console.log("Plan RELANCE 2026-2030 positioning: PASS");
console.log("Public procurement references: PASS");
console.log("Official ARCOP destination: PASS");
console.log("Official national development plan: PASS");
console.log("Human procurement responsibility: PASS");
console.log("Illustrative procurement exercise: PASS");
console.log("Existing six priorities retained: PASS");
console.log("Eight priority icons configured: PASS");
console.log("Dynamic desktop grid: PASS");
console.log("Government endorsement excluded: PASS");
