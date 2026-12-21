import { Link, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import PageIntro from "../../components/ui/PageIntro.jsx";
import StrategicPillars from "../../components/sections/StrategicPillars.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import ActionLink from "../../components/ui/ActionLink.jsx";

import {
  EXPERTISE_CATALOGUE,
  resolveExpertiseSelection,
} from "../../data/expertise.js";

import {
  getPagePath,
} from "../../data/navigation.js";

const outcomeIds = [
  "first",
  "second",
  "third",
];

function ExpertiseIndex({ language, search, selected, t }) {
  return (
    <nav
      aria-label={t("page.indexLabel")}
      className="kai-commercial-index kai-service-index min-w-0 rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-3 lg:p-4"
    >
      <p className="section-eyebrow px-2">
        {t("page.indexLabel")}
      </p>

      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {EXPERTISE_CATALOGUE.map((capability) => {
          const active = capability.id === selected.id;

          return (
            <li key={capability.id}>
              <Link
                to={{
                  pathname: getPagePath(language, "expertise"),
                  search,
                  hash: `#expertise-${capability.id}`,
                }}
                aria-current={active ? "location" : undefined}
                className={[
                  "group flex h-full min-h-14 items-center gap-3",
                  "rounded-[var(--bmc-radius-sm)] border px-4 py-3",
                  "transition-colors",
                  active
                    ? "border-[var(--bmc-navy)] bg-[var(--bmc-navy)] text-white"
                    : "border-transparent bg-white text-[var(--bmc-dark)] hover:border-[var(--bmc-blue)]",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={[
                    "shrink-0 text-xs font-semibold",
                    active
                      ? "text-[var(--bmc-africa-sand)]"
                      : "text-[var(--bmc-blue)]",
                  ].join(" ")}
                >
                  {capability.number}
                </span>

                <span className="flex-1 text-sm font-semibold leading-5">
                  {t(capability.titleKey)}
                </span>

                <span aria-hidden="true" className="shrink-0">
                  &rarr;
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ExpertiseDetail({ capability, t }) {
  const prefix = `details.${capability.id}`;
  const anchor = `expertise-${capability.id}`;
  const headingId = `${anchor}-heading`;

  return (
    <section
      id={anchor}
      aria-labelledby={headingId}
      className="min-w-0 overflow-hidden rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-white"
    >
      <div className="relative isolate overflow-hidden bg-[var(--bmc-navy)] p-5 text-white lg:px-7 lg:py-6">
        <div aria-hidden="true" className="regional-pattern" />

        <div className="relative z-10">
          <span className="section-eyebrow section-eyebrow--light">
            {capability.number} / {t(capability.titleKey)}
          </span>

          <h2
            id={headingId}
            className="max-w-[820px] text-balance text-[clamp(1.5rem,2.45vw,2.25rem)] font-medium leading-tight tracking-tight"
          >
            {t(`${prefix}.headline`)}
          </h2>
        </div>
      </div>

      <div className="grid items-start gap-6 p-5 xl:grid-cols-[1.15fr_0.85fr] lg:p-7">
        <div className="min-w-0 space-y-5">
          <div>
            <h3 className="text-base font-semibold text-[var(--bmc-dark)]">
              {t("page.challengeLabel")}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--bmc-muted)]">
              {t(`${prefix}.challenge`)}
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[var(--bmc-dark)]">
              {t("page.responseLabel")}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--bmc-muted)]">
              {t(`${prefix}.response`)}
            </p>
          </div>

          <div className="rounded-lg border-l-2 border-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] px-4 py-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bmc-action)]">
              {t("page.exampleLabel")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--bmc-dark)]">
              {t(`${prefix}.example`)}
            </p>
          </div>
        </div>

        <div className="min-w-0 rounded-[var(--bmc-radius-md)] bg-[var(--bmc-surface)] p-5">
          <span
            aria-hidden="true"
            className="mb-3 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]"
          />

          <h3 className="text-base font-semibold text-[var(--bmc-dark)]">
            {t("page.outcomesLabel")}
          </h3>

          <ul className="mt-3 divide-y divide-[var(--bmc-border)]">
            {outcomeIds.map((outcomeId) => (
              <li
                key={outcomeId}
                className="flex items-start gap-3 py-3 text-sm leading-6 text-[var(--bmc-dark)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--bmc-blue)]"
                >
                  <path
                    d="M5 12l4 4L19 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span>{t(`${prefix}.outcomes.${outcomeId}`)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-[var(--bmc-border)] pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bmc-action)]">
              {t("page.startLabel")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {t(`${prefix}.start`)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ExpertisePage() {
  const { language } = useParams();
  const { hash, search } = useLocation();
  const selected = resolveExpertiseSelection(hash);

  const { t } = useTranslation(
    ["expertise", "common"],
    { lng: language },
  );

  return (
    <div>
      <PageIntro
        mediaId="expertise"
        compact
        eyebrow={t("overview.eyebrow")}
        title={t("page.title")}
        description={t("page.description")}
      />

      <section className="bg-white py-10 lg:py-12">
        <Container>
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(260px,0.85fr)_minmax(0,2.15fr)]">
            <ExpertiseIndex
              language={language}
              search={search}
              selected={selected}
              t={t}
            />

            <ExpertiseDetail
              capability={selected}
              t={t}
            />
          </div>
        </Container>
      </section>

      <StrategicPillars />

      <section
        aria-labelledby="expertise-contact-heading"
        className="
          bg-[var(--bmc-africa-ivory)]
          py-16 lg:py-24
        "
      >
        <Container>
          <div
            className="
              flex flex-col items-start
              justify-between gap-8
              lg:flex-row lg:items-center
            "
          >
            <SectionHeading
              id="expertise-contact-heading"
              title={t("page.closingTitle")}
              description={t("page.closingDescription")}
            />

            <ActionLink
              to={{
                pathname: getPagePath(language, "contact"),
                search: "?intent=listening",
              }}
              className="w-full shrink-0 sm:w-auto"
            >
              {t("common:actions.listeningSession")}
            </ActionLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
