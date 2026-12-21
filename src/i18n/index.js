import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import frCommon from "./locales/fr/common.json" with { type: "json" };
import enCommon from "./locales/en/common.json" with { type: "json" };
import frHome from "./locales/fr/home.json" with { type: "json" };
import frExpertise from "./locales/fr/expertise.json" with { type: "json" };
import frSectors from "./locales/fr/sectors.json" with { type: "json" };
import frProducts from "./locales/fr/products.json" with { type: "json" };
import frApproach from "./locales/fr/approach.json" with { type: "json" };
import frAbout from "./locales/fr/about.json" with { type: "json" };
import frContact from "./locales/fr/contact.json" with { type: "json" };

export const SUPPORTED_LANGUAGES = Object.freeze(["fr", "en"]);

export const DEFAULT_LANGUAGE = "fr";

const initialized = i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: {
        common: frCommon,
        home: frHome,
        expertise: frExpertise,
        sectors: frSectors,
        products: frProducts,
        approach: frApproach,
        about: frAbout,
        contact: frContact,

      },
      en: {
        common: enCommon,

      },
    },

    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,

    load: "languageOnly",

    ns: ["common", "home", "expertise", "sectors", "products", "approach", "about", "contact"],
    defaultNS: "common",

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },

    returnNull: false,
    returnEmptyString: false,
  });

let englishRequest;

export function ensureEnglishResources() {
  if (!englishRequest) {
    englishRequest = initialized
      .then(() => import("./englishResources.js"))
      .then(({ default: resources }) => {
        for (const [namespace, dictionary] of Object.entries(resources)) {
          if (!i18n.hasResourceBundle("en", namespace)) {
            i18n.addResourceBundle(
              "en",
              namespace,
              dictionary,
              true,
              true,
            );
          }
        }
      })
      .catch((error) => {
        englishRequest = undefined;
        throw error;
      });
  }

  return englishRequest;
}

// Node-based qualification requires both complete dictionaries.
export const i18nReady =
  typeof window === "undefined"
    ? initialized.then(async (result) => {
        await ensureEnglishResources();
        return result;
      })
    : initialized;

export async function loadRouteLanguage({ params }) {
  if (params.language !== "en") {
    return { translationError: false };
  }

  try {
    await ensureEnglishResources();

    return { translationError: false };
  } catch (error) {
    console.error("English resource loading failed:", error);

    return { translationError: true };
  }
}

export default i18n;
