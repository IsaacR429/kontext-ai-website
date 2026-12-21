import { useState } from "react";
import { useTranslation } from "react-i18next";

import { getSector } from "../../../data/sectors.js";

const prefix = "govknowledge.experience";

const userIds = Object.freeze([
  "executives",
  "departmentLeaders",
  "operations",
  "legalCompliance",
  "auditGovernance",
  "informationManagement",
  "newEmployees",
]);

const journeyIds = Object.freeze([
  "knowledge",
  "question",
  "verification",
  "application",
]);

function ExperienceHeading({ id, title, description }) {
  return (
    <div className="max-w-[850px]">
      <h3
        id={id}
        className="
          text-balance text-[clamp(1.5rem,2.7vw,2.25rem)]
          font-medium leading-[1.15]
          tracking-[-0.04em] text-[var(--bmc-dark)]
        "
      >
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
        {description}
      </p>
    </div>
  );
}

function InstitutionalUseCases({ product, language, t }) {
  const [selectedId, setSelectedId] = useState(product.sectorIds[0]);

  const { t: sectorT } = useTranslation("sectors", {
    lng: language,
  });

  const activeId = product.sectorIds.includes(selectedId)
    ? selectedId
    : product.sectorIds[0];

  const casePrefix = `${prefix}.cases.${activeId}`;

  return (
    <section aria-labelledby="govknowledge-use-cases-heading">
      <ExperienceHeading
        id="govknowledge-use-cases-heading"
        title={t(`${prefix}.title`)}
        description={t(`${prefix}.description`)}
      />

      <div
        role="group"
        aria-label={t(`${prefix}.title`)}
        className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4"
      >
        {product.sectorIds.map((sectorId) => {
          const sector = getSector(sectorId);
          const selected = sectorId === activeId;

          return (
            <button
              key={sectorId}
              type="button"
              aria-pressed={selected}
              aria-controls="govknowledge-active-use-case"
              onClick={() => setSelectedId(sectorId)}
              className={[
                "min-h-14 rounded-[var(--bmc-radius-md)]",
                "border px-4 py-3 text-left",
                "text-sm font-semibold leading-6 transition-colors",
                selected
                  ? "border-[var(--bmc-navy)] bg-[var(--bmc-navy)] text-white"
                  : "border-[var(--bmc-border)] bg-white text-[var(--bmc-dark)] hover:border-[var(--bmc-blue)]",
              ].join(" ")}
            >
              {sectorT(sector.titleKey)}
            </button>
          );
        })}
      </div>

      <div
        id="govknowledge-active-use-case"
        aria-live="polite"
        aria-atomic="true"
        className="
          mt-3 grid gap-5
          rounded-[var(--bmc-radius-xl)]
          border border-[var(--bmc-border)]
          bg-[var(--bmc-surface)] p-5 lg:p-6
          lg:grid-cols-[1.15fr_0.85fr] lg:gap-6
        "
      >
        <div>
          <h4
            className="
              text-[clamp(1.2rem,2vw,1.6rem)]
              font-semibold leading-snug
              tracking-[-0.035em] text-[var(--bmc-dark)]
            "
          >
            {t(`${casePrefix}.title`)}
          </h4>

          <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
            {t(`${casePrefix}.description`)}
          </p>

          <h5 className="mt-5 text-sm font-semibold text-[var(--bmc-dark)]">
            {t(`${prefix}.valueLabel`)}
          </h5>

          <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
            {t(`${casePrefix}.value`)}
          </p>
        </div>

        <div
          className="
            flex flex-col justify-center
            rounded-[var(--bmc-radius-lg)]
            bg-[var(--bmc-navy)] p-5 text-white lg:p-6
          "
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="mb-4 h-7 w-7 text-[var(--bmc-blue-light)]"
          >
            <path
              d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H9l-5 3v-6.5A7.5 7.5 0 0 1 11.5 4H13a7 7 0 0 1 7 7.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--bmc-blue-light)]">
            {t(`${prefix}.questionLabel`)}
          </p>

          <blockquote className="mt-3 text-lg leading-7 tracking-[-0.02em]">
            {t(`${casePrefix}.question`)}
          </blockquote>
        </div>
      </div>

      <p className="mt-5 max-w-[1000px] text-xs leading-6 text-[var(--bmc-muted)]">
        {t(`${prefix}.disclaimer`)}
      </p>
    </section>
  );
}

function InstitutionalUsers({ t }) {
  const [selectedUserId, setSelectedUserId] = useState(userIds[0]);
  const activeUserId = userIds.includes(selectedUserId)
    ? selectedUserId
    : userIds[0];

  const activeIndex = userIds.indexOf(activeUserId);
  const userPrefix = `${prefix}.users.${activeUserId}`;

  return (
    <section
      aria-labelledby="govknowledge-users-heading"
      className="border-t border-[var(--bmc-border)] pt-7 lg:pt-9"
    >
      <ExperienceHeading
        id="govknowledge-users-heading"
        title={t(`${prefix}.usersTitle`)}
        description={t(`${prefix}.usersDescription`)}
      />

      <div className="mt-5 grid items-stretch gap-3 lg:grid-cols-[1fr_1fr]">
        <div
          role="group"
          aria-labelledby="govknowledge-users-heading"
          className="grid content-start gap-2 rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-3 sm:grid-cols-2"
        >
          {userIds.map((userId, index) => {
            const selected = userId === activeUserId;

            return (
              <button
                key={userId}
                type="button"
                aria-pressed={selected}
                aria-controls="govknowledge-active-profile"
                onClick={() => setSelectedUserId(userId)}
                className={[
                  "flex min-h-14 items-center gap-3 rounded-[var(--bmc-radius-sm)] border px-3 py-3 text-left transition-colors",
                  selected
                    ? "border-[var(--bmc-navy)] bg-[var(--bmc-navy)] text-white"
                    : "border-[var(--bmc-border)] bg-white text-[var(--bmc-dark)] hover:border-[var(--bmc-blue)]",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={selected
                    ? "text-xs font-semibold text-[var(--bmc-africa-sand)]"
                    : "text-xs font-semibold text-[var(--bmc-blue)]"}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1 text-sm font-medium leading-5">
                  {t(`${prefix}.users.${userId}.title`)}
                </span>

                <span aria-hidden="true">&rarr;</span>
              </button>
            );
          })}
        </div>

        <div
          id="govknowledge-active-profile"
          aria-live="polite"
          aria-atomic="true"
          className="relative isolate flex min-h-[220px] flex-col justify-center overflow-hidden rounded-[var(--bmc-radius-lg)] bg-[var(--bmc-navy)] p-6 text-white lg:p-8"
        >
          <div aria-hidden="true" className="regional-pattern" />

          <div className="relative z-10">
            <span aria-hidden="true" className="text-sm font-semibold text-[var(--bmc-africa-sand)]">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span aria-hidden="true" className="my-4 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]" />

            <h4 className="text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-tight tracking-tight">
              {t(`${userPrefix}.title`)}
            </h4>

            <p className="mt-4 max-w-[620px] text-sm leading-7 text-white/85">
              {t(`${userPrefix}.description`)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function KnowledgeJourney({ t }) {
  return (
    <section
      aria-labelledby="govknowledge-journey-heading"
      className="border-t border-[var(--bmc-border)] pt-7 lg:pt-9"
    >
      <ExperienceHeading
        id="govknowledge-journey-heading"
        title={t(`${prefix}.journeyTitle`)}
        description={t(`${prefix}.journeyDescription`)}
      />

      <ol
        className="
          mt-5 grid gap-px overflow-hidden
          rounded-[var(--bmc-radius-xl)]
          border border-[var(--bmc-border)]
          bg-[var(--bmc-border)]
          sm:grid-cols-2 xl:grid-cols-4
        "
      >
        {journeyIds.map((stepId, index) => (
          <li
            key={stepId}
            className="relative min-w-0 bg-white p-5 lg:p-6"
          >
            <span
              aria-hidden="true"
              className="
                inline-flex h-10 w-10 items-center justify-center
                rounded-full bg-[var(--bmc-navy)]
                text-base font-semibold text-white
              "
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            {index < journeyIds.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute right-5 top-7 hidden text-lg text-[var(--bmc-africa-gold)] xl:block"
              >
                &rarr;
              </span>
            )}

            <h4 className="mt-4 text-base font-semibold tracking-[-0.025em] text-[var(--bmc-dark)]">
              {t(`${prefix}.journey.${stepId}.title`)}
            </h4>

            <p className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {t(`${prefix}.journey.${stepId}.description`)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function GovKnowledgeExperience({
  product,
  language,
  t,
}) {
  return (
    <div
      className="
        mt-7 space-y-7
        border-t border-[var(--bmc-border)]
        pt-7 lg:mt-9 lg:space-y-9 lg:pt-9
      "
    >
      <InstitutionalUseCases
        product={product}
        language={language}
        t={t}
      />

      <InstitutionalUsers t={t} />

      <KnowledgeJourney t={t} />
    </div>
  );
}
