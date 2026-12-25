import assert from "node:assert/strict";
import fs from "node:fs";

function read(file) {
  return fs.readFileSync(file, "utf8");
}

const expected = [
  "ownership",
  "hosting",
  "security",
  "authority",
];

const home = read("src/pages/home/HomePage.jsx");

const source = read(
  "src/pages/home/sections/InstitutionalTrustSection.jsx",
);

const positions = [
  "<HeroSection />",
  "<InstitutionalTrustSection />",
  "<RegionalPriorities />",
  "<ExpertiseSection />",
].map((marker) => home.indexOf(marker));

assert.ok(
  positions.every(
    (position, index) =>
      position >= 0 &&
      (index === 0 || position > positions[index - 1]),
  ),
);

assert.equal(
  home.split("<InstitutionalTrustSection />").length,
  2,
);

for (const language of ["fr", "en"]) {
  const content = JSON.parse(
    read("src/i18n/locales/" + language + "/home.json"),
  ).institutionalTrust;

  assert.deepEqual(
    Object.keys(content.items).sort(),
    [...expected].sort(),
  );

  assert.match(content.title, /confiance|trust/i);
  assert.match(content.action, /souveraineté|sovereignty/i);

  for (const id of expected) {
    const item = content.items[id];

    assert.ok(item.title.trim().length > 5);
    assert.ok(item.description.trim().length > 25);
    assert.ok(item.description.trim().split(/\s+/).length <= 25);
  }

  assert.match(
    content.items.ownership.description,
    /restitution|returned/i,
  );

  assert.match(
    content.items.hosting.description,
    /approuvé|approved/i,
  );

  assert.match(
    content.items.security.description,
    /sensibilité|sensitivity/i,
  );

  assert.match(
    content.items.authority.description,
    /sources/i,
  );

  assert.match(
    content.items.authority.description,
    /décisions|decisions/i,
  );

  assert.doesNotMatch(
    JSON.stringify(content),
    /100\s*%|zero leakage|zéro risque|guaranteed|certified/i,
  );
}

assert.ok(source.includes("principles.map"));
assert.ok(source.includes("TrustIcon"));
assert.ok(source.includes("useParams"));
assert.ok(source.includes('useTranslation("home"'));
assert.ok(source.includes("govknowledge#govknowledge-sovereignty"));
assert.ok(source.includes("institutional-trust-heading"));
assert.ok(source.includes("focus-visible:"));
assert.ok(source.includes("sm:grid-cols-2"));
assert.ok(source.includes("lg:grid-cols-4"));

const commercial = read(
  "src/pages/products/govknowledge/GovKnowledgeCommercial.jsx",
);

assert.ok(
  commercial.includes('id="govknowledge-sovereignty"'),
);

console.log("Four institutional trust principles: PASS");
console.log("Bilingual trust positioning: PASS");
console.log("Concise homepage descriptions: PASS");
console.log("Human decision authority: PASS");
console.log("Qualified hosting positioning: PASS");
console.log("Sovereignty destination exists: PASS");
console.log("Homepage placement: PASS");
console.log("Responsive layout contract: PASS");
console.log("Keyboard focus styling: PASS");
console.log("Unsupported guarantees excluded: PASS");
