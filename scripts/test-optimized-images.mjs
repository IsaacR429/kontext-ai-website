import assert from "node:assert/strict";
import path from "node:path";
import {
  readFileSync,
  statSync,
} from "node:fs";

import sharp from "sharp";

import {
  optimizedImages,
  optimizedImagesPlugin,
} from "./optimized-images.mjs";

assert.equal(optimizedImages.length, 4);

const root = process.cwd();

const plugin = optimizedImagesPlugin();

plugin.configResolved({ root });

const importer = path.resolve(
  root,
  "src/components/media/ProductBrand.jsx",
);

for (const asset of optimizedImages) {
  const input = await sharp(asset.source).metadata();
  const output = await sharp(asset.output).metadata();

  assert.equal(output.format, "webp");

  assert.ok(
    statSync(asset.output).size < statSync(asset.source).size,
  );

  if (input.hasAlpha) {
    assert.ok(output.hasAlpha);
  }

  const expected = path.resolve(root, asset.output)
    .split(path.sep).join("/");

  const relative = path.relative(
    path.dirname(importer),
    path.resolve(root, asset.source),
  ).split(path.sep).join("/");

  assert.equal(
    plugin.resolveId(relative + "?url", importer),
    expected + "?url",
  );

  assert.equal(
    plugin.resolveId("/" + asset.source, importer),
    expected,
  );

  assert.equal(
    plugin.resolveId(path.resolve(root, asset.source), importer),
    expected,
  );

  if (asset.output.includes("logo")) {
    assert.equal(output.width, 840);
  } else {
    assert.equal(output.width, input.width);
    assert.equal(output.height, input.height);
  }

  console.log(asset.output + ": PASS");
}

for (const file of [
  "/src/assets/video/africa-hero.mp4",
  "/src/assets/video/page-intros/sectors-hero.webp",
  "/src/assets/video/page-intros/about-hero.webp",
  "/src/assets/video/page-intros/approach-hero.webp",
  "/src/assets/video/product-heroes/govknowledge-hero.webp",
  "/src/assets/video/products/govknowledge.webp",
]) {
  assert.equal(plugin.resolveId(file, importer), null);
}

const config = readFileSync("vite.config.js", "utf8");

assert.ok(config.includes("optimizedImagesPlugin()"));
assert.ok(config.includes("seoBuildPlugin()"));
assert.ok(config.includes("seoPreviewPlugin()"));

console.log("Optimized image mappings: PASS");
console.log("Original assets retained: PASS");
console.log("Transparency checks: PASS");
console.log("Product media exclusions: PASS");
console.log("Existing SEO plugins: PASS");
