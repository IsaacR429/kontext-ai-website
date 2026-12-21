import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import PageIntro from "../../components/ui/PageIntro.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import ActionLink from "../../components/ui/ActionLink.jsx";

import {
  DELIVERY_PRINCIPLES,
  DELIVERY_STAGES,
} from "../../data/approach.js";

import { getPagePath } from "../../data/navigation.js";

function DeliveryMethodology({ t }) {
  const location = useLocation();
  const [selection, setSelection] = useState(null);

  const linkedStage = DELIVERY_STAGES.find(
    (stage) => location.hash === "#delivery-" + stage.id
  );

  const selectedStage =
    selection?.location === location
      ? selection.stage
      : linkedStage || DELIVERY_STAGES[0];

  const selectedIndex = DELIVERY_STAGES.indexOf(selectedStage);

  function selectStage(stage) {
    setSelection({ location, stage });
  }

  return (
    <section
      id="delivery-methodology"
      aria-labelledby="delivery-methodology-heading"
      className="bg-white py-8 lg:py-12"
    >
      <Container>
        <SectionHeading
          id="delivery-methodology-heading"
          title={t("page.methodologyTitle")}
          description={t("page.methodologyDescription")}
          className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
        />

        <div className="mt-6 grid overflow-hidden rounded-[var(--bmc-radius-xl)] border border-[var(--bmc-border)] bg-white lg:grid-cols-[0.85fr_1.15fr]">
          <ol className="grid content-start divide-y divide-[var(--bmc-border)] border-b border-[var(--bmc-border)] bg-[var(--bmc-surface)] lg:border-b-0 lg:border-r">
            {DELIVERY_STAGES.map((stage) => {
              const active = selectedStage.id === stage.id;

              return (
                <li key={stage.id} id={"delivery-" + stage.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-controls="delivery-stage-detail"
                    onClick={() => selectStage(stage)}
                    className={[
                      "flex min-h-14 w-full items-center gap-3 px-4 py-4 text-left sm:px-5",
                      "transition-colors duration-200",
                      "focus-visible:relative focus-visible:z-10",
                      active
                        ? "bg-[var(--bmc-navy)] text-white"
                        : "text-[var(--bmc-dark)] hover:bg-white",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={active
                        ? "shrink-0 text-sm font-semibold text-[var(--bmc-africa-sand)]"
                        : "shrink-0 text-sm font-semibold text-[var(--bmc-blue)]"}
                    >
                      {stage.number}
                    </span>

                    <span className="min-w-0 flex-1 text-sm font-semibold leading-6">
                      {t(stage.titleKey)}
                    </span>

                    {active && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4 w-4 shrink-0 text-[var(--bmc-africa-sand)]"
                      >
                        <path
                          d="m9 6 6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex min-w-0 flex-col p-5 sm:p-7 lg:p-9">
            <div
              id="delivery-stage-detail"
              aria-labelledby="delivery-stage-heading"
              aria-live="polite"
              className="flex flex-1 flex-col"
            >
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="text-4xl font-medium tracking-tight text-[#80633d]">
                  {selectedStage.number}
                </span>

                <span aria-hidden="true" className="text-xs font-medium text-[var(--bmc-muted)]">
                  {selectedIndex + 1} / {DELIVERY_STAGES.length}
                </span>
              </div>

              <span aria-hidden="true" className="mt-4 block h-0.5 w-9 bg-[var(--bmc-africa-gold)]" />

              <h3
                id="delivery-stage-heading"
                className="mt-4 text-[clamp(1.4rem,2.5vw,2rem)] font-semibold leading-tight tracking-tight text-[var(--bmc-dark)]"
              >
                {t(selectedStage.titleKey)}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)] sm:text-base">
                {t(selectedStage.descriptionKey)}
              </p>

              <div className="mt-auto pt-6">
                <div className="rounded-[var(--bmc-radius-md)] border-l-2 border-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--bmc-blue)]">
                    {t("page.outcomeLabel")}
                  </p>

                  <p className="mt-2 text-sm font-medium leading-7 text-[var(--bmc-dark)]">
                    {t(selectedStage.outcomeKey)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--bmc-border)] pt-4">
              <button
                type="button"
                disabled={selectedIndex === 0}
                aria-label={selectedIndex > 0
                  ? t(DELIVERY_STAGES[selectedIndex - 1].titleKey)
                  : undefined}
                onClick={() => selectStage(DELIVERY_STAGES[selectedIndex - 1])}
                className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--bmc-border)] text-[var(--bmc-blue)] hover:bg-[var(--bmc-surface)] disabled:opacity-30"
              >
                <span aria-hidden="true">&larr;</span>
              </button>

              <button
                type="button"
                disabled={selectedIndex === DELIVERY_STAGES.length - 1}
                aria-label={selectedIndex < DELIVERY_STAGES.length - 1
                  ? t(DELIVERY_STAGES[selectedIndex + 1].titleKey)
                  : undefined}
                onClick={() => selectStage(DELIVERY_STAGES[selectedIndex + 1])}
                className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--bmc-border)] text-[var(--bmc-blue)] hover:bg-[var(--bmc-surface)] disabled:opacity-30"
              >
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function DeliveryPrinciples({ language, t }) {
  return (
    <section
      id="delivery-principles"
      aria-labelledby="delivery-principles-heading"
      className="
        border-y border-[var(--bmc-border)]
        bg-[var(--bmc-africa-ivory)]
        py-8 lg:py-12
      "
    >
      <Container>
        <SectionHeading
          id="delivery-principles-heading"
          className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
          title={t("page.principlesTitle")}
          description={t("page.principlesDescription")}
        />

        <ul className="mt-5 grid gap-px overflow-hidden rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-border)] sm:grid-cols-2 xl:grid-cols-4">
          {DELIVERY_PRINCIPLES.map((principle) => (
            <li
              key={principle.id}
              className="
                relative min-w-0
                border-t-2 border-[var(--bmc-africa-gold)]
                bg-white p-5 lg:p-6
              "
            >
              <span
                aria-hidden="true"
                className="text-2xl font-medium tracking-tight text-[#80633D]"
              >
                {principle.number}
              </span>

              <span
                aria-hidden="true"
                className="mt-4 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]"
              />

              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[var(--bmc-dark)]">
                {t(principle.titleKey)}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
                {t(principle.descriptionKey)}
              </p>
            </li>
          ))}
        </ul>

        <Link
          to={{
            pathname: getPagePath(language, "expertise"),
            hash: "#strategic-pillars",
          }}
          className="
            mt-4 inline-flex min-h-11 items-center gap-3
            text-sm font-semibold text-[var(--bmc-blue)]
            hover:underline
          "
        >
          {t("page.strategyLink")}
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </Container>
    </section>
  );
}

function InstitutionalCommitment({ t }) {
  return (
    <section
      id="institutional-commitment"
      aria-labelledby="institutional-commitment-heading"
      className="bg-white py-8 lg:py-12"
    >
      <Container>
        <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <SectionHeading
            id="institutional-commitment-heading"
            eyebrow={t("commitment.eyebrow")}
            title={t("commitment.title")}
            description={t("commitment.description")}
            className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
          />

          <div className="relative border-l-2 border-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] p-5 sm:p-7">
            <span
              aria-hidden="true"
              className="mb-4 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]"
            />

            <p className="text-[clamp(1.15rem,2vw,1.65rem)] font-medium leading-snug tracking-tight text-[var(--bmc-dark)]">
              {t("commitment.statement")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function ApproachPage() {
  const { language } = useParams();

  const { t } = useTranslation(
    ["approach", "common"],
    { lng: language },
  );

  return (
    <>
      <PageIntro
        mediaId="approach"
        compact
        eyebrow={t("common:navigation.approach")}
        title={t("page.title")}
        description={t("page.description")}
      />

      <DeliveryMethodology t={t} />
      <DeliveryPrinciples language={language} t={t} />

      <InstitutionalCommitment t={t} />

      <section
        aria-labelledby="approach-contact-heading"
        className="relative isolate overflow-hidden bg-[var(--bmc-navy)] py-8 text-white lg:py-12"
      >
        <div aria-hidden="true" className="regional-pattern" />

        <Container className="relative z-10">
          <div className="grid items-center gap-5 lg:grid-cols-[1fr_auto]">
            <SectionHeading
              id="approach-contact-heading"
              theme="dark"
              className="[&_h2]:text-[clamp(1.6rem,3vw,2.5rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
              title={t("page.closingTitle")}
              description={t("page.closingDescription")}
            />

            <ActionLink
              to={{
                pathname: getPagePath(language, "contact"),
                search: "?intent=listening",
              }}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {t("common:actions.listeningSession")}
            </ActionLink>
          </div>
        </Container>
      </section>
    </>
  );
}
