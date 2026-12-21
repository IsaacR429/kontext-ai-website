import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import SectionHeading from "../../../components/ui/SectionHeading.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";

import { EXPERTISE_CATALOGUE } from "../../../data/expertise.js";
import { getPagePath } from "../../../data/navigation.js";

const capabilityIcons = Object.freeze({
  modernization: "M4 5h16v10H4z M8 19h8 M12 15v4",
  data: "M4 20V4 M4 20h16 M8 16v-5 M12 16V7 M16 16v-8",
  digitization: "M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7",
  automation: "M12 3v4 M12 17v4 M3 12h4 M17 12h4 M7 7h10v10H7z M10 10h4v4h-4z",
  digitalFinance: "M3 6h18v12H3z M3 10h18 M6 15h4 M16 15h2",
  resilience: "M12 4v5 M5 15h14 M5 15v4 M19 15v4 M9 9h6v6H9z",
  cybersecurity: "M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6z M8 12l3 3 5-6",
});

export default function ExpertiseSection() {
  const { language } = useParams();
  const { t } = useTranslation(
    ["expertise", "common"],
    { lng: language },
  );

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="bg-white kai-home-block py-8 lg:py-10"
    >
      <Container>
        <SectionHeading className="kai-home-heading"
          id="expertise-heading"
          eyebrow={t("overview.eyebrow")}
          title={t("overview.title")}
          description={t("overview.description")}
        />

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {EXPERTISE_CATALOGUE.map((capability) => (
            <li
              key={capability.id}
              className={
                capability.id === "cybersecurity"
                  ? "sm:col-span-2 lg:col-span-3 xl:col-span-2"
                  : ""
              }
            >
              <Link
                to={{
                  pathname: getPagePath(language, "expertise"),
                  hash: `#expertise-${capability.id}`,
                }}
                className="
                  group block h-full rounded-[var(--bmc-radius-md)]
                  border border-[var(--bmc-border)]
                  bg-white p-5 transition-colors
                  hover:border-[var(--bmc-blue)]
                  hover:bg-[var(--bmc-surface)]
                "
              >
                <div className="flex items-center justify-between gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-7 w-7 text-[var(--bmc-blue)]"
                  >
                    <path d={capabilityIcons[capability.id]} />
                  </svg>

                  <span
                    aria-hidden="true"
                    className="text-lg text-[var(--bmc-blue)]"
                  >
                    &rarr;
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold leading-snug text-[var(--bmc-dark)]">
                  {t(capability.titleKey)}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
                  {t(`homepage.${capability.id}`)}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <ActionLink
            to={getPagePath(language, "expertise")}
            className="w-full sm:w-auto"
          >
            {t("common:actions.exploreExpertise")}
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
