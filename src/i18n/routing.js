import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from "./index.js";

export const LANGUAGE_STORAGE_KEY = "bmc-africa-language";

export function isSupportedLanguage(language) {
  return SUPPORTED_LANGUAGES.includes(language);
}

export function readPreferredLanguage(storage) {
  try {
    const availableStorage = storage ?? globalThis.localStorage;

    const savedLanguage = availableStorage.getItem(
      LANGUAGE_STORAGE_KEY,
    );

    return isSupportedLanguage(savedLanguage)
      ? savedLanguage
      : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function savePreferredLanguage(language, storage) {
  if (!isSupportedLanguage(language)) {
    return false;
  }

  try {
    const availableStorage = storage ?? globalThis.localStorage;

    availableStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      language,
    );

    return true;
  } catch {
    return false;
  }
}

export function getLanguageHome(language) {
  const selectedLanguage = isSupportedLanguage(language)
    ? language
    : DEFAULT_LANGUAGE;

  return `/${selectedLanguage}/`;
}

export function getLanguageSwitchTarget(location, nextLanguage) {
  if (!isSupportedLanguage(nextLanguage)) {
    throw new Error(`Unsupported language: ${nextLanguage}`);
  }

  const [, currentLanguage, ...segments] =
    location.pathname.split("/");

  if (!isSupportedLanguage(currentLanguage)) {
    throw new Error("Current route has no supported language.");
  }

  const suffix = segments.length
    ? `/${segments.join("/")}`
    : "/";

  return {
    pathname: `/${nextLanguage}${suffix}`,
    search: location.search ?? "",
    hash: location.hash ?? "",
  };
}