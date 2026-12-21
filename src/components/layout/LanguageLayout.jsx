import ScrollManager from "./ScrollManager.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import { useEffect } from "react";
import {
  Navigate,
  Outlet,
  useLoaderData,
  useParams,
} from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  getLanguageHome,
  isSupportedLanguage,
  savePreferredLanguage,
} from "../../i18n/routing.js";

import {
  DEFAULT_LANGUAGE,
} from "../../i18n/index.js";

function LocalizedLayout({ language }) {
  const { t, i18n } = useTranslation("common", {
    lng: language,
  });

  useEffect(() => {
    savePreferredLanguage(language);

    document.documentElement.lang = language;

    if (i18n.resolvedLanguage !== language) {
      i18n.changeLanguage(language).catch((error) => {
        console.error("Language synchronization failed:", error);
      });
    }
  }, [language, i18n]);

  useEffect(() => {
    document.title = t("metadata.title");

    const description = document.querySelector(
      'meta[name="description"]',
    );

    if (description) {
      description.setAttribute(
        "content",
        t("metadata.description"),
      );
    }
  }, [language, t]);

  return (
    <>
      <a
        href="#main-content"
        onClick={(event) => {
          const content = document.getElementById("main-content");

          if (content) {
            event.preventDefault();
            content.focus();
            content.scrollIntoView({ block: "start" });
          }
        }}
        className="
          fixed -left-[9999px] top-2 z-[60]
          rounded-lg bg-[var(--bmc-action)]
          px-4 py-3 font-medium text-white
          focus:left-4
        "
      >
        {t("accessibility.skipToContent")}
      </a>

      <ScrollManager />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function LanguageLayout() {
  const { language } = useParams();
  const routeData = useLoaderData();

  if (!isSupportedLanguage(language)) {
    return (
      <Navigate
        to={getLanguageHome(DEFAULT_LANGUAGE)}
        replace
      />
    );
  }


  if (language === "en" && routeData?.translationError) {
    return (
      <main
        lang="en"
        className="grid min-h-screen place-items-center bg-white px-6"
      >
        <div
          role="alert"
          className="max-w-md text-center text-[var(--bmc-dark)]"
        >
          <h1 className="text-2xl font-semibold">
            We could not load the English version.
          </h1>

          <p className="mt-3 text-[var(--bmc-muted)]">
            Check your connection and try again.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-[var(--bmc-action)] px-5 py-3 text-white"
            >
              Try again
            </button>

            <a
              href={getLanguageHome(DEFAULT_LANGUAGE)}
              lang="fr"
              className="rounded-lg border border-[var(--bmc-border)] px-5 py-3"
            >
              Continuer en français
            </a>
          </div>
        </div>
      </main>
    );
  }

  return <LocalizedLayout language={language} />;
}