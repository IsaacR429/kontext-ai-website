import ActionLink from "../ui/ActionLink.jsx";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import kontextLogo from "../../assets/branding/initiatives/kontextai-logo.webp";

import Container from "../ui/Container.jsx";

import {
  PRIMARY_NAVIGATION,
  getPagePath,
} from "../../data/navigation.js";

export default function Footer() {
  const { language } = useParams();

  const { t } = useTranslation("common", {
    lng: language,
  });

  return (
    <footer
      className="
        border-t border-[var(--bmc-border)]
        bg-[var(--bmc-surface)]
      "
    >
      <Container>
        <div
          className="
            grid gap-12 py-14
            md:grid-cols-2 md:gap-10
            lg:grid-cols-[1.25fr_1fr_1fr]
            lg:gap-12 lg:py-20
          "
        >
          {/* Corporate identity */}
          <div>
            <Link
              to={getPagePath(language, "home")}
              aria-label={`${t("brand.name")} - ${t("navigation.home")}`}
              className="inline-flex flex-col items-start"
            >
              <img
                src={kontextLogo} alt="" width="2048" height="682" className="h-auto w-[180px] lg:w-[192px] max-w-full object-contain"
              />

              <span
                className="
                  mt-1 self-end
                  text-[10px] font-semibold
                  uppercase tracking-[0.25em] regional-brand-signature
                  text-[var(--bmc-blue)]
                "
              >
                {t("brand.region")}
              </span>
            </Link>

            <p
              className="
                mt-6 max-w-[380px]
                text-sm leading-7
                text-[var(--bmc-muted)]
              "
            >
              {t("footer.description")}
            </p>
          </div>

          {/* Central navigation */}
          <nav
            aria-label={t("footer.navigationLabel")}
          >
            <h2
              className="
                text-sm font-semibold
                text-[var(--bmc-dark)]
              "
            >
              {t("footer.navigationTitle")}
            </h2>

            <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {PRIMARY_NAVIGATION.map((page) => (
                <li key={page.id}>
                  <Link
                    to={getPagePath(language, page.id)}
                    className="
                      inline-flex min-h-8 items-center
                      text-sm leading-6
                      text-[var(--bmc-muted)]
                      transition-colors duration-300
                      hover:text-[var(--bmc-blue)]
                    "
                  >
                    {t(page.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact invitation */}
          <div className="md:col-span-2 lg:col-span-1">
            <span
              aria-hidden="true"
              className="
                mb-5 block h-0.5 w-9
                bg-[var(--bmc-blue)]
              "
            />

            <h2
              className="
                text-2xl font-medium
                leading-tight tracking-[-0.03em]
                text-[var(--bmc-dark)]
              "
            >
              {t("footer.contactTitle")}
            </h2>

            <p
              className="
                mt-4 max-w-[380px]
                text-sm leading-7
                text-[var(--bmc-muted)]
              "
            >
              {t("footer.contactDescription")}
            </p>

            <ActionLink
              to={getPagePath(language, "contact")}
              className="mt-6"
            >
              {t("actions.contact")}
            </ActionLink>
          </div>
        </div>
      </Container>

      {/* Corporate bottom bar */}
      <div className="relative isolate overflow-hidden bg-[var(--bmc-dark)] text-white">
        <div aria-hidden="true" className="regional-pattern" />
        <Container className="relative z-10">
          <div
            className="
              flex flex-wrap items-center
              justify-between gap-x-6 gap-y-3
              py-5 text-xs leading-6
            "
          >
            <span className="text-white/80">
              {t("brand.name")}
            </span>

            <span className="text-[var(--bmc-blue-light)]">
              {t("footer.regionalFocus")}
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
