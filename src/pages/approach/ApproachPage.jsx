import frDelivery from "../../i18n/locales/fr/delivery.json";
import enDelivery from "../../i18n/locales/en/delivery.json";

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

function InstitutionalDeliveryDetails({ stageId }) {
  const { language } = useParams();
  const copy = language === "en" ? enDelivery : frDelivery;
  const stage = copy.stages[stageId];

  return (
    <span
      data-section="kai-institutional-delivery"
      className="mt-5 grid min-w-0 gap-3 border-t border-current/15 pt-5 text-left"
    >
      <span className="block rounded-lg border border-[#d9e2dc] bg-white p-4">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#20563f]">
          <span
            aria-hidden="true"
            className="h-px w-5 shrink-0 bg-[#bc7920]"
          />
          {copy.contribution}
        </span>

        <span className="mt-2 block text-sm font-normal leading-6 text-[#40564e]">
          {stage.contribution}
        </span>
      </span>

      <span className="block rounded-lg border border-[#d9e2dc] bg-[#faf9f6] p-4">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#20563f]">
          <span
            aria-hidden="true"
            className="h-px w-5 shrink-0 bg-[#bc7920]"
          />
          {copy.deliverable}
        </span>

        <span className="mt-2 block text-sm font-normal leading-6 text-[#40564e]">
          {stage.deliverable}
        </span>
      </span>

      <span className="block rounded-lg border-l-2 border-[#bc7920] bg-[#173b32] p-4 text-white">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#ffda91]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5 shrink-0"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 3 3 5-6" />
          </svg>

          {copy.decision}
        </span>

        <span className="mt-2 block text-sm font-normal leading-6 text-white">
          {stage.decision}
        </span>
      </span>
    </span>
  );
}

function StageDirectionLabel({ direction }) {
  const { language } = useParams();

  const labels = language === "en"
    ? { previous: "Previous stage", next: "Next stage" }
    : { previous: "Étape précédente", next: "Étape suivante" };

  return (
    <span className="sr-only">
      {labels[direction]}
    </span>
  );
}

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
                <InstitutionalDeliveryDetails stageId={selectedStage.id} />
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
                <StageDirectionLabel direction="previous" />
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
                <StageDirectionLabel direction="next" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProgressiveInvestment({ language }) {
  const copy = language === "en" ? enDelivery.pilot : frDelivery.pilot;

  return (
    <section
      id="pilot-investment"
      aria-labelledby="pilot-investment-heading"
      className="border-y border-[var(--kai-border)] bg-[var(--kai-surface)] py-12 lg:py-16"
    >
      <Container>
        <div className="max-w-4xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--kai-action)]">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--kai-gold)]"
            />

            {copy.eyebrow}
          </p>

          <h2
            id="pilot-investment-heading"
            className="mt-5 text-balance text-[clamp(1.8rem,3.5vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.045em] text-[var(--kai-ink)]"
          >
            {copy.title}
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--kai-muted)]">
            {copy.description}
          </p>
        </div>

        <ol className="mt-8 grid gap-4 lg:grid-cols-3">
          {["scope", "experiment", "decide"].map((id, index) => (
            <li
              key={id}
              className="min-w-0 rounded-2xl border border-[var(--kai-border)] bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-[var(--kai-action)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-[var(--kai-gold)]"
                />
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-[var(--kai-ink)]">
                {copy.steps[id].title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--kai-muted)]">
                {copy.steps[id].description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid min-w-0 gap-5 xl:grid-cols-[1.15fr_0.85fr]">
          <article className="relative isolate min-w-0 overflow-hidden rounded-2xl bg-[var(--kai-forest)] p-6 text-white sm:p-8">
            <div aria-hidden="true" className="regional-pattern" />

            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--kai-light)]">
                {copy.exampleLabel}
              </p>

              <h3 className="mt-4 text-balance text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                {copy.exampleTitle}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/85">
                {copy.exampleDescription}
              </p>

              <h4 className="mt-6 text-sm font-semibold">
                {copy.measurementLabel}
              </h4>

              <ul className="mt-3 divide-y divide-white/15">
                {["time", "access", "cost"].map((id) => (
                  <li
                    key={id}
                    className="flex items-start gap-3 py-3 text-sm leading-6 text-white/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--kai-light)]"
                    />

                    {copy.measures[id]}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-white/20 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--kai-mint)]">
                  {copy.durationLabel}
                </p>

                <p className="mt-2 text-2xl font-medium tracking-tight">
                  {copy.duration}
                </p>

                <p className="mt-2 text-sm leading-6 text-white/85">
                  {copy.durationNote}
                </p>
              </div>
            </div>
          </article>

          <article className="flex min-w-0 flex-col rounded-2xl border border-[var(--kai-border)] bg-white p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="h-0.5 w-10 bg-[var(--kai-gold)]"
            />

            <h3 className="mt-5 text-balance text-2xl font-medium leading-tight tracking-tight text-[var(--kai-ink)] sm:text-3xl">
              {copy.investmentTitle}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--kai-muted)]">
              {copy.investmentDescription}
            </p>

            <ul className="my-5 divide-y divide-[var(--kai-border)]">
              {["existing", "costs", "equipment", "procurement"].map((id) => (
                <li
                  key={id}
                  className="flex items-start gap-3 py-4 text-sm leading-6 text-[var(--kai-ink)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 size-5 shrink-0 text-[var(--kai-action)]"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>

                  {copy.investment[id]}
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <ActionLink
                to={{
                  pathname: getPagePath(language, "contact"),
                  search: "?intent=listening",
                }}
                className="w-full sm:w-auto"
              >
                {copy.cta}
              </ActionLink>
            </div>
          </article>
        </div>

        <p className="mt-5 max-w-5xl text-sm leading-6 text-[var(--kai-muted)]">
          {copy.qualification}
        </p>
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
      <ProgressiveInvestment language={language} />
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
