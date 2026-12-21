import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../ui/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

import {
  STRATEGIC_PILLARS,
} from "../../data/strategy.js";

import {
  getExpertise,
} from "../../data/expertise.js";

import {
  getPagePath,
} from "../../data/navigation.js";

function PillarCard({
  pillar,
  language,
  t,
  showExpertiseLinks,
}) {
  return (
    <li
      className="
        flex min-w-0 flex-col
        rounded-[var(--bmc-radius-lg)]
        border border-[var(--bmc-border)]
        bg-white p-5 sm:p-6
      "
    >
      <div className="flex items-center justify-between">
        <span
          aria-hidden="true"
          className="
            text-xl font-medium
            tracking-[-0.05em]
            text-[var(--bmc-blue)]
          "
        >
          {pillar.number}
        </span>

        <span
          aria-hidden="true"
          className="
            h-0.5 w-9
            bg-[var(--bmc-africa-gold)]
          "
        />
      </div>

      <h3
        className="
          mt-4 max-w-[600px]
          text-[clamp(1.15rem,1.6vw,1.4rem)]
          font-semibold leading-[1.3]
          tracking-[-0.035em]
          text-[var(--bmc-dark)]
        "
      >
        {t(pillar.titleKey)}
      </h3>

      <p
        className="
          mb-4 mt-3 max-w-[650px]
          text-sm leading-6
          text-[var(--bmc-muted)]
        "
      >
        {t(pillar.descriptionKey)}
      </p>

      {showExpertiseLinks && (
        <details className="group mt-auto border-t border-[var(--bmc-border)] pt-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-[var(--bmc-blue)] [&::-webkit-details-marker]:hidden">
            <span>
              {t("strategy.expertiseLabel")} ({pillar.expertiseIds.length})
            </span>

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>

          <ul className="mt-2 flex flex-wrap gap-2">
            {pillar.expertiseIds.map((expertiseId) => {
              const capability = getExpertise(expertiseId);

              return (
                <li key={expertiseId}>
                  <Link
                    to={{
                      pathname: getPagePath(language, "expertise"),
                      hash: `#expertise-${capability.id}`,
                    }}
                    className="
                      inline-flex min-h-11 items-center
                      rounded-[var(--bmc-radius-sm)]
                      border border-[var(--bmc-border)]
                      bg-[var(--bmc-surface)]
                      px-3 py-2 text-xs font-medium
                      leading-5 text-[var(--bmc-dark)]
                      transition-colors
                      hover:border-[var(--bmc-blue)]
                      hover:text-[var(--bmc-blue)]
                    "
                  >
                    {t(capability.titleKey)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>
      )}
    </li>
  );
}

export default function StrategicPillars({
  showExpertiseLinks = true,
  id = "strategic-pillars",
}) {
  const { language } = useParams();

  const { t } = useTranslation("expertise", {
    lng: language,
  });

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="
        border-b border-[var(--bmc-border)]
        bg-[var(--bmc-surface)]
        py-10 lg:py-12
      "
    >
      <Container>
        <SectionHeading
          id={headingId}
          className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
          eyebrow={t("strategy.eyebrow")}
          title={t("strategy.title")}
          description={t("strategy.description")}
        />

        <ul
          className="
            mt-6 grid items-start gap-3
            md:grid-cols-2
            lg:mt-7 lg:gap-4
          "
        >
          {STRATEGIC_PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.id}
              pillar={pillar}
              language={language}
              t={t}
              showExpertiseLinks={showExpertiseLinks}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}