import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const localeRoot = "src/i18n/locales";

const languages = ["fr", "en"];

const decoder = new TextDecoder("utf-8", {
  fatal: true,
});

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(
    ([key, value]) => {
      const fullKey = prefix
        ? `${prefix}.${key}`
        : key;

      return value !== null &&
        typeof value === "object"
        ? flatten(value, fullKey)
        : [[fullKey, value]];
    },
  );
}

function readDictionary(filePath) {
  const bytes = fs.readFileSync(filePath);

  return JSON.parse(
    decoder.decode(bytes)
  );
}

function findEncodingIssues(value) {
  const problems = [];

  if (value.includes("\uFFFD")) {
    problems.push("Unicode replacement character");
  }

  if (/\u00c3[\u0080-\u00bf]|\u00c2[\u0080-\u00bf]|\u00e2\u20ac|\u00ef\u00bb\u00bf/u.test(value)) {
    problems.push("Possible mojibake");
  }

  // A genuine question may end with a question mark.
  // Internal question marks are suspicious in our copy.
  if (/\?(?!\s*$)/u.test(value)) {
    problems.push("Suspicious internal question mark");
  }

  if (/[\u0080-\u009f]/u.test(value)) {
    problems.push("Unexpected control character");
  }

  return problems;
}

// Verify that the detector catches known failure patterns.
assert.ok(
  findEncodingIssues("s?curit?").length > 0
);

assert.ok(
  findEncodingIssues("donn\u00c3\u00a9es").length > 0
);

assert.ok(
  findEncodingIssues("texte\uFFFD").length > 0
);

assert.deepEqual(
  findEncodingIssues("s\u00e9curit\u00e9"),
  []
);

assert.deepEqual(
  findEncodingIssues("Comment pouvons-nous vous aider ?"),
  []
);

console.log("Encoding detector self-tests: PASS");

const namespaces = {};
const errors = [];

let dictionaryCount = 0;
let translationCount = 0;

for (const language of languages) {
  const directory = path.join(
    localeRoot,
    language,
  );

  const files = fs.readdirSync(directory)
    .filter((file) => file.endsWith(".json"))
    .sort();

  namespaces[language] = files;

  for (const file of files) {
    const filePath = path.join(directory, file);

    let dictionary;

    try {
      dictionary = readDictionary(filePath);
    } catch (error) {
      errors.push(
        `${language}/${file}: Invalid UTF-8 or JSON: ${error.message}`
      );
      continue;
    }

    const entries = flatten(dictionary);

    dictionaryCount += 1;

    for (const [key, value] of entries) {
      translationCount += 1;

      if (typeof value !== "string") {
        errors.push(
          `${language}/${file}:${key}: Expected string`
        );
        continue;
      }

      if (!value.trim()) {
        errors.push(
          `${language}/${file}:${key}: Empty translation`
        );
      }

      for (const issue of findEncodingIssues(value)) {
        errors.push(
          `${language}/${file}:${key}: ${issue}`
        );
      }
    }

    console.log(
      `Scanned ${language}/${file}: ${entries.length} values`
    );
  }
}

assert.deepEqual(
  namespaces.fr,
  namespaces.en,
  "Locale namespace mismatch"
);

for (const file of namespaces.fr) {
  const fr = readDictionary(
    path.join(localeRoot, "fr", file)
  );

  const en = readDictionary(
    path.join(localeRoot, "en", file)
  );

  assert.deepEqual(
    flatten(fr).map(([key]) => key).sort(),
    flatten(en).map(([key]) => key).sort(),
    `Translation key mismatch: ${file}`
  );
}

console.log("All namespace translation keys match: PASS");

const frenchProducts = readDictionary(
  path.join(localeRoot, "fr", "products.json")
);

assert.equal(
  frenchProducts.govknowledge.vision.title,
  "De la connaissance \u00e0 l'intelligence institutionnelle."
);

assert.equal(
  frenchProducts.govknowledge.vision.security.title,
  "La s\u00e9curit\u00e9 au c\u0153ur de chaque \u00e9volution."
);

assert.equal(
  frenchProducts.govknowledge.vision.efficiency.title,
  "Une efficacit\u00e9 au service des \u00e9quipes."
);

assert.equal(
  frenchProducts.govknowledge.vision.stages.decision.title,
  "Intelligence d\u00e9cisionnelle"
);

assert.match(
  frenchProducts.kontextai.headline,
  /num\u00e9rique/u
);

assert.match(
  frenchProducts.kontextai.benefits.quality.title,
  /qualit\u00e9/u
);

console.log("Critical French accents verified: PASS");

if (errors.length > 0) {
  for (const error of errors) {
    console.error(error);
  }

  throw new Error(
    `${errors.length} translation integrity issues detected`
  );
}

console.log("Dictionaries scanned:", dictionaryCount);
console.log("Translation values scanned:", translationCount);
console.log("Encoding issues detected:", errors.length);

console.log("\nAll translation encoding tests: PASS");