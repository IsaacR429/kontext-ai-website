import ScrollManager from "./ScrollManager.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import { useEffect } from "react";
import {
  Navigate,
  Outlet,
  useLoaderData,
  useLocation,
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
  const { pathname } = useLocation();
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
    let active = true;

    const fallback = {
      title: t("metadata.title"),
      description: t("metadata.description"),
    };

    import("../../seo/pageMetadata.js")
      .then(async ({ loadPageMetadata, applyPageMetadata }) => {
        const metadata = await loadPageMetadata(language, pathname);

        if (active) {
          applyPageMetadata(metadata ?? fallback, language, pathname);
        }
      })
      .catch(() => {
        if (!active) {
          return;
        }

        document.title = fallback.title;

        document.head.querySelector('meta[name="robots"]')
          ?.setAttribute("content", "noindex,follow");

        document.head.querySelector('meta[name="description"]')
          ?.setAttribute("content", fallback.description);

        for (const selector of [
          'link[rel="canonical"]',
          'link[rel="alternate"][hreflang]',
          'meta[property="og:url"]',
          'meta[property="og:title"]',
          'meta[property="og:description"]',
          'meta[name="twitter:title"]',
          'meta[name="twitter:description"]',
        ]) {
          document.head.querySelectorAll(selector)
            .forEach(element => element.remove());
        }
      });

    return () => {
      active = false;
    };
  }, [language, pathname, t]);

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