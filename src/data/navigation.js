import {
  getLanguageHome,
  isSupportedLanguage,
} from "../i18n/routing.js";

export const SITE_PAGES = Object.freeze([
  {
    id: "home",
    path: "",
    labelKey: "navigation.home",
    placement: "primary",
  },
  {
    id: "expertise",
    path: "expertise",
    labelKey: "navigation.expertise",
    placement: "primary",
  },
  {
    id: "sectors",
    path: "sectors",
    labelKey: "navigation.sectors",
    placement: "primary",
  },
  {
    id: "products",
    path: "products",
    labelKey: "navigation.products",
    placement: "primary",
  },
  {
    id: "approach",
    path: "approach",
    labelKey: "navigation.approach",
    placement: "primary",
  },
  {
    id: "about",
    path: "about",
    labelKey: "navigation.about",
    placement: "primary",
  },
  {
    id: "contact",
    path: "contact",
    labelKey: "navigation.contact",
    placement: "cta",
  },
].map((page) => Object.freeze(page)));

export const PRIMARY_NAVIGATION = Object.freeze(
  SITE_PAGES.filter(
    (page) => page.placement === "primary",
  ),
);

export function getSitePage(pageId) {
  const page = SITE_PAGES.find(
    (entry) => entry.id === pageId,
  );

  if (!page) {
    throw new Error(`Unknown page: ${pageId}`);
  }

  return page;
}

export function getPagePath(language, pageId) {
  if (!isSupportedLanguage(language)) {
    throw new Error(`Unsupported language: ${language}`);
  }

  const page = getSitePage(pageId);

  return `${getLanguageHome(language)}${page.path}`;
}