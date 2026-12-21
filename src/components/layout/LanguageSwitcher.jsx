import {
  Link,
  useLocation,
  useParams,
} from "react-router-dom";

import { useTranslation } from "react-i18next";

import { SUPPORTED_LANGUAGES } from "../../i18n/index.js";

import {
  getLanguageSwitchTarget,
} from "../../i18n/routing.js";

const languageNames = {
  fr: "Français",
  en: "English",
};

export default function LanguageSwitcher({ onNavigate }) {
  const { language } = useParams();
  const location = useLocation();

  const { t } = useTranslation("common", {
    lng: language,
  });

  return (
    <div
      role="group"
      aria-label={t("language.label")}
      className="flex shrink-0 items-center gap-0.5 rounded-lg border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-0.5"
    >
      {SUPPORTED_LANGUAGES.map((code) => (
        <div key={code} className="flex items-center">
          <Link
            to={getLanguageSwitchTarget(location, code)}
            lang={code}
            hrefLang={code}
            aria-label={languageNames[code]}
            aria-current={
              code === language ? "true" : undefined
            }
            onClick={(event) => {
              if (code === language) {
                event.preventDefault();
                return;
              }

              onNavigate?.();
            }}
            className={[
              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2",
              "text-xs font-semibold transition-colors duration-300",
              code === language
                ? "bg-white text-[var(--bmc-blue)] shadow-sm"
                : "text-[var(--bmc-muted)] hover:text-[var(--bmc-dark)]",
            ].join(" ")}
          >
            {code.toUpperCase()}
          </Link>
        </div>
      ))}
    </div>
  );
}