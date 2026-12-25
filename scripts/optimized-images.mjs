import path from "node:path";

export const optimizedImages = Object.freeze([
  {
    source: "src/assets/images/africa/africa-hero.webp",
    output: "src/optimized/africa-hero.webp",
  },
  {
    source: "src/assets/video/page-intros/expertise-hero.webp",
    output: "src/optimized/expertise-hero.webp",
  },
  {
    source: "src/assets/branding/govknowledge-logo.png",
    output: "src/optimized/govknowledge-logo.webp",
  },
  {
    source: "src/assets/branding/initiatives/kontextai-logo.webp",
    output: "src/optimized/kontextai-logo.webp",
  },
]);

export function optimizedImagesPlugin() {
  let root;
  let mapping;

  return {
    name: "kontext-optimized-images",
    enforce: "pre",

    configResolved(config) {
      root = config.root;

      mapping = new Map(
        optimizedImages.map(asset => [
          path.resolve(root, asset.source),
          path.resolve(root, asset.output),
        ]),
      );
    },

    resolveId(source, importer) {
      if (!importer || !mapping || source.startsWith("\0")) {
        return null;
      }

      const queryIndex = source.search(/[?#]/);

      const filename = queryIndex === -1
        ? source
        : source.slice(0, queryIndex);

      const suffix = queryIndex === -1
        ? ""
        : source.slice(queryIndex);

      if (
        !filename.endsWith(".webp") &&
        !filename.endsWith(".png")
      ) {
        return null;
      }

      const cleanImporter = importer.split("?")[0];

      let resolved;

      if (filename.startsWith("/src/")) {
        resolved = path.resolve(root, filename.slice(1));
      } else if (path.isAbsolute(filename)) {
        resolved = path.resolve(filename);
      } else if (filename.startsWith(".")) {
        resolved = path.resolve(
          path.dirname(cleanImporter),
          filename,
        );
      } else {
        return null;
      }

      const replacement = mapping.get(resolved);

      if (!replacement) {
        return null;
      }

      return replacement.split(path.sep).join("/") + suffix;
    },
  };
}
