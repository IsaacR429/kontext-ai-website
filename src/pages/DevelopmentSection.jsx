import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../components/ui/Container.jsx";

import {
  getSitePage,
  getPagePath,
} from "../data/navigation.js";

export default function DevelopmentSection({ pageId }) {
  const { language } = useParams();

  const { t } = useTranslation("common", {
    lng: language,
  });

  const page = getSitePage(pageId);

  return (
    <div
      className="
        min-h-[calc(100svh_-_var(--bmc-header-height))]
        bg-[var(--bmc-white)]
      "
    >
      <Container>
        <div className="py-24 lg:py-32">
          <span className="section-eyebrow">
            {t("brand.name")}
          </span>

          <h1
            className="
              text-[clamp(2.5rem,6vw,5rem)]
              font-medium leading-[1.05]
              tracking-[-0.05em]
              text-[var(--bmc-dark)]
            "
          >
            {t(page.labelKey)}
          </h1>

          <p className="mt-6 text-lg text-[var(--bmc-muted)]">
            {t("development.pagePending")}
          </p>

          <Link
            to={getPagePath(language, "home")}
            className="
              mt-10 inline-flex rounded-xl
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