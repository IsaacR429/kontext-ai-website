import {
  Link,
  useParams,
} from "react-router-dom";

import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";

import {
  getLanguageHome,
} from "../../i18n/routing.js";

export default function LocalizedNotFound() {
  const { language } = useParams();

  const { t } = useTranslation("common", {
    lng: language,
  });

  return (
    <div className="min-h-screen">
      <Container>
        <div className="py-24">
          <span className="section-eyebrow">404</span>

          <h1 className="text-4xl font-medium text-[var(--bmc-dark)]">
            {t("errors.notFound")}
          </h1>

          <p className="mt-5 text-[var(--bmc-muted)]">
            {t("errors.notFoundDescription")}
          </p>

          <Link
            to={getLanguageHome(language)}
            className="
              mt-8 inline-flex rounded-xl
              bg-[var(--bmc-action)]
              px-6 py-4 font-medium text-white
            "
          >
            {t("actions.backHome")}
          </Link>
        </div>
      </Container>
    </div>
  );
}