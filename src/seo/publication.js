export function getPublicationOrigin(url, enabled) {
  if (enabled !== "true") {
    return "";
  }

  if (!url) {
    throw new Error("A public HTTPS origin is required for indexing.");
  }

  const parsed = new URL(url);

  if (
    parsed.protocol !== "https:" ||
    parsed.username ||
    parsed.password ||
    parsed.port ||
    parsed.pathname !== "/" ||
    parsed.search ||
    parsed.hash ||
    !parsed.hostname.includes(".") ||
    parsed.hostname.endsWith(".invalid") ||
    parsed.hostname.endsWith(".local") ||
    parsed.hostname === "localhost"
  ) {
    throw new Error("Invalid public website origin.");
  }

  return parsed.origin;
}

export function getPublicationLinks(origin, language, paths) {
  if (!origin || !paths?.fr || !paths?.en || !paths[language]) {
    return [];
  }

  return [
    {
      rel: "canonical",
      href: origin + paths[language],
    },
    {
      rel: "alternate",
      hreflang: "fr",
      href: origin + paths.fr,
    },
    {
      rel: "alternate",
      hreflang: "en",
      href: origin + paths.en,
    },
    {
      rel: "alternate",
      hreflang: "x-default",
      href: origin + paths.fr,
    },
  ];
}
