import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  shouldDeferVideo,
} from "../src/utils/videoDelivery.js";

const cases = [
  ["Missing connection", null, false],
  ["Unknown connection", {}, false],
  ["Fast connection", { effectiveType: "4g" }, false],
  ["Fast connection with saver", {
    effectiveType: "4g",
    saveData: true,
  }, true],
  ["Slow 2G", { effectiveType: "slow-2g" }, true],
  ["2G", { effectiveType: "2g" }, true],
  ["3G", { effectiveType: "3g" }, true],
  ["Data Saver", { saveData: true }, true],
  ["Data Saver disabled", { saveData: false }, false],
  ["Unknown network generation", {
    effectiveType: "unknown",
  }, false],
  ["3G without Data Saver", {
    effectiveType: "3g",
    saveData: false,
  }, true],
];

for (const [label, connection, expected] of cases) {
  assert.equal(
    shouldDeferVideo(connection),
    expected,
    label,
  );

  console.log(label + ": PASS");
}

const read = file => readFileSync(file, "utf8");

const hero = read("src/pages/home/sections/HeroSection.jsx");
const background = read("src/components/media/BackgroundMedia.jsx");
const band = read("src/components/media/ProductVideoBand.jsx");

for (const source of [hero, background, band]) {
  assert.ok(source.includes("useState(shouldDeferVideo)"));
  assert.ok(source.includes("setDeferred(false)"));
  assert.ok(source.includes("useReducedMotion"));
  assert.ok(source.includes("!deferred"));
  assert.ok(source.includes("togglePlayback"));
  assert.ok(source.includes("muted"));
  assert.ok(source.includes("playsInline"));
}

assert.ok(hero.includes("videoAvailable && !deferred"));
assert.ok(hero.includes("setHasFrame(true)"));

assert.ok(background.includes(
  "available && entered && !deferred",
));

assert.ok(background.includes("disabled={!entered}"));
assert.ok(background.includes("IntersectionObserver"));
assert.ok(background.includes("observer.disconnect()"));
assert.ok(background.includes("poster={posterSource}"));

assert.ok(band.includes("!reducedMotion"));
assert.ok(band.includes("!userPaused"));
assert.ok(band.includes("IntersectionObserver"));
assert.ok(band.includes("ProductPreview"));

console.log("Homepage delivery integration: PASS");
console.log("Shared background integration: PASS");
console.log("Product video integration: PASS");
console.log("Reduced motion source contracts: PASS");
console.log("Manual playback source contracts: PASS");
