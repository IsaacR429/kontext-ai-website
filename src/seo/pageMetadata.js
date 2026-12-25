import { getPublicationLinks } from "./publication.js";

import {
  SITE_PAGES,
  getPagePath,
} from "../data/navigation.js";

import {
  PRODUCT_CATALOGUE,
} from "../data/products.js";

import {
  getProductPath,
} from "../data/productNavigation.js";

const loaders = {
  fr: () => import("./metadata.fr.js"),
  en: () => import("./metadata.en.js"),
};

function normalizePath(pathname) {
  let result = pathname;

  while (result.length > 1 && result.endsWith("/")) {
    result = result.slice(0, -1);
  }

  return result;
}

export function getMetadataRoutes(language) {
  return [
    ...SITE_PAGES.map(page => ({
      id: page.id,
      path: getPagePath(language, page.id),
    })),
    ...PRODUCT_CATALOGUE.map(product => ({
      id: product.id,
      path: getProductPath(language, product.id),
    })),
  ];
}

export function resolveMetadataId(language, pathname) {
  if (!Object.hasOwn(loaders, language)) {
    return null;
  }

  const currentPath = normalizePath(pathname);

  const route = getMetadataRoutes(language).find(
    entry => normalizePath(entry.path) === currentPath,
  );

  return route?.id ?? null;
}

export async function loadPageMetadata(language, pathname) {
  const id = resolveMetadataId(language, pathname);

  if (!id) {
    return null;
  }

  const dictionary = await loaders[language]();

  return dictionary.default[id] ?? null;
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(
    'meta[' + attribute + '="' + key + '"]',
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

export function applyPageMetadata(metadata, language, pathname) {
  document.title = metadata.title;

  setMeta("name", "description", metadata.description);

  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "KONTEXT AI");
  setMeta("property", "og:title", metadata.title);
  setMeta("property", "og:description", metadata.description);

  setMeta("name", "twitter:card", "summary");
  setMeta("name", "twitter:title", metadata.title);
  setMeta("name", "twitter:description", metadata.description);

  const id = resolveMetadataId(language, pathname);
  const origin = document.documentElement.dataset.publicOrigin ?? "";

  const paths = id
    ? {
        fr: getMetadataRoutes("fr").find(route => route.id === id)?.path,
        en: getMetadataRoutes("en").find(route => route.id === id)?.path,
      }
    : null;

  const links = getPublicationLinks(origin, language, paths);

  for (const element of document.head.querySelectorAll(
    'link[rel="canonical"], link[rel="alternate"][hreflang], meta[property="og:url"]',
  )) {
    element.remove();
  }

  setMeta(
    "name",
    "robots",
    links.length ? "index,follow" : "noindex,follow",
  );

  for (const attributes of links) {
    const element = document.createElement("link");

    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value);
    }

    document.head.appendChild(element);

    if (attributes.rel === "canonical") {
      setMeta("property", "og:url", attributes.href);
    }
  }

}
