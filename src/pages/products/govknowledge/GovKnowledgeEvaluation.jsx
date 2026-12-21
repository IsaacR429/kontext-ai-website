import {
  DataSovereignty,
  EconomicValue,
} from "./GovKnowledgeCommercial.jsx";

const prefix = "govknowledge.evaluation";

const governanceIds = Object.freeze([
  "access",
  "verification",
  "oversight",
  "accountability",
]);

const measurementIds = Object.freeze([
  "productivity",
  "informationQuality",
  "knowledgePreservation",
  "operationalEfficiency",
  "governance",
  "adoption",
]);

const adoptionIds = Object.freeze([
  "understand",
  "scope",
  "evaluate",
  "expand",
]);

function EvaluationHeading({ id, title, description }) {
  return (
    <div className="max-w-[850px]">
      <h3
        id={id}
        className="
          text-balance text-[clamp(1.5rem,2.7vw,2.15rem)]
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

function InstitutionalGovernance({ t }) {
  return (
    <section
      id="govknowledge-governance"
      aria-labelledby="govknowledge-governance-heading"
    >
      <DataSovereignty t={t} />

      <EvaluationHeading
        id="govknowledge-governance-heading"
        title={t(`${prefix}.governanceTitle`)}
        description={t(`${prefix}.governanceDescription`)}
      />

      <div className="mt-5 divide-y divide-[var(--bmc-border)] overflow-hidden rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)]">
        {governanceIds.map((id, index) => (
          <details key={id} open={index === 0} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-4 text-sm font-semibold text-[var(--bmc-dark)] hover:bg-white [&::-webkit-details-marker]:hidden">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 shrink-0 text-[var(--bmc-blue)]"
              >
                <path
                  d="M12 3l8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6l8-3Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="m9 12 2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="min-w-0 flex-1">
                {t(prefix + ".governance." + id + ".question")}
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
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </summary>

            <p className="px-5 pb-5 text-sm leading-7 text-[var(--bmc-muted)]">
              {t(prefix + ".governance." + id + ".answer")}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ValueMeasurement({ t }) {
  return (
    <section
      id="govknowledge-measurement"
      aria-labelledby="govknowledge-measurement-heading"
      className="border-t border-[var(--bmc-border)] pt-7 lg:pt-9"
    >
      <EconomicValue t={t} />

      <EvaluationHeading
        id="govknowledge-measurement-heading"
        title={t(`${prefix}.measurementTitle`)}
        description={t(`${prefix}.measurementDescription`)}
      />

      <dl className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {measurementIds.map((id) => (
          <div
            key={id}
            className="
              min-w-0 rounded-[var(--bmc-radius-md)]
              border border-[var(--bmc-border)]
              bg-[var(--bmc-surface)] p-4 lg:p-5
            "
          >
            <dt className="flex items-start gap-2 text-base font-semibold leading-6 text-[var(--bmc-dark)]">
              <span aria-hidden="true" className="mt-1 text-xs text-[var(--bmc-blue)]">
                &#10003;
              </span>
              {t(`${prefix}.measurements.${id}.title`)}
            </dt>

            <dd className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {t(`${prefix}.measurements.${id}.indicator`)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ProgressiveAdoption({ t }) {
  return (
    <section
      id="govknowledge-adoption"
      aria-labelledby="govknowledge-adoption-heading"
      className="border-t border-[var(--bmc-border)] pt-7 lg:pt-9"
    >
      <EvaluationHeading
        id="govknowledge-adoption-heading"
        title={t(`${prefix}.adoptionTitle`)}
        description={t(`${prefix}.adoptionDescription`)}
      />

      <ol
        className="
          mt-5 grid overflow-hidden
          rounded-[var(--bmc-radius-lg)]
          bg-[var(--bmc-navy)] text-white
          sm:grid-cols-2 xl:grid-cols-4
        "
      >
        {adoptionIds.map((id, index) => (
          <li
            key={id}
            className="
              relative min-w-0 p-5 lg:p-6
              border-b border-white/15
              last:border-b-0
              sm:border-r sm:last:border-r-0
              xl:border-b-0
            "
          >
            <span
              aria-hidden="true"
              className="
                text-2xl font-medium
                tracking-[-0.04em]
                text-[var(--bmc-blue-light)]
              "
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            {index < adoptionIds.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute right-5 top-6 hidden text-xl text-[var(--bmc-africa-gold)] xl:block"
              >
                &rarr;
              </span>
            )}

            <div className="mt-4">
              <h4 className="text-base font-semibold leading-6">
                {t(`${prefix}.adoption.${id}.title`)}
              </h4>

              <p className="mt-2 text-sm leading-6 text-white/80">
                {t(`${prefix}.adoption.${id}.description`)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function GovKnowledgeEvaluation({ t }) {
  return (
    <div
      className="
        mt-7 space-y-7
        border-t border-[var(--bmc-border)]
        pt-7 lg:mt-9 lg:space-y-9 lg:pt-9
      "
    >
      <InstitutionalGovernance t={t} />
      <ValueMeasurement t={t} />
      <ProgressiveAdoption t={t} />
    </div>
  );
}
