const prefix = "kontextai.project";

const preparationIds = Object.freeze([
  "volume",
  "condition",
  "diversity",
  "organization",
  "quality",
  "governance",
  "intendedUse",
  "delivery",
]);

function ProjectScenarios({ product, t }) {
  const scenarioIds = [...product.sectorIds, "ongoing"];

  return (
    <section
      id="kontextai-scenarios"
      aria-labelledby="kontextai-scenarios-heading"
    >
      <h3
        id="kontextai-scenarios-heading"
        className="
          max-w-[850px] text-balance
          text-[clamp(1.5rem,2.7vw,2.15rem)]
          font-medium leading-[1.15]
          tracking-[-0.04em] text-[var(--bmc-dark)]
        "
      >
        {t(`${prefix}.title`)}
      </h3>

      <p className="mt-3 max-w-[850px] text-sm leading-7 text-[var(--bmc-muted)]">
        {t(`${prefix}.description`)}
      </p>

      <div className="mt-5 divide-y divide-[var(--bmc-border)] overflow-hidden rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-white">
        {scenarioIds.map((id, index) => (
          <details
            key={id}
            open={index === 0}
            className="group bg-white"
          >
            <summary
              className="
                flex min-h-14 cursor-pointer
                list-none items-center gap-3
                px-4 py-3 hover:bg-[var(--bmc-surface)]
                sm:gap-5 sm:px-5
                [&::-webkit-details-marker]:hidden
              "
            >
              <span
                aria-hidden="true"
                className="shrink-0 text-base font-medium text-[var(--bmc-blue)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span
                className="
                  min-w-0 flex-1 text-sm font-semibold
                  leading-6 tracking-[-0.02em]
                  text-[var(--bmc-dark)] sm:text-base
                "
              >
                {t(`${prefix}.scenarios.${id}.title`)}
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="
                  h-5 w-5 shrink-0
                  text-[var(--bmc-blue)]
                  transition-transform group-open:rotate-180
                "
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

            <dl
              className="
                grid gap-4 border-t
                border-[var(--bmc-border)]
                bg-[var(--bmc-surface)]
                p-4 sm:p-5
                lg:grid-cols-2 lg:gap-8
              "
            >
              <div>
                <dt className="text-sm font-semibold text-[var(--bmc-dark)]">
                  {t(`${prefix}.examplesLabel`)}
                </dt>

                <dd className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
                  {t(`${prefix}.scenarios.${id}.documents`)}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-semibold text-[var(--bmc-dark)]">
                  {t(`${prefix}.objectiveLabel`)}
                </dt>

                <dd className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
                  {t(`${prefix}.scenarios.${id}.objective`)}
                </dd>
              </div>
            </dl>
          </details>
        ))}
      </div>
    </section>
  );
}

function ProjectPreparation({ t }) {
  return (
    <section
      id="kontextai-preparation"
      aria-labelledby="kontextai-preparation-heading"
      className="border-t border-[var(--bmc-border)] pt-7 lg:pt-9"
    >
      <h3
        id="kontextai-preparation-heading"
        className="
          max-w-[850px] text-balance
          text-[clamp(1.5rem,2.7vw,2.15rem)]
          font-medium leading-[1.15]
          tracking-[-0.04em] text-[var(--bmc-dark)]
        "
      >
        {t(`${prefix}.preparationTitle`)}
      </h3>

      <p className="mt-3 max-w-[850px] text-sm leading-7 text-[var(--bmc-muted)]">
        {t(`${prefix}.preparationDescription`)}
      </p>

      <dl
        className="
          mt-5 grid gap-3
          sm:grid-cols-2 xl:grid-cols-4
        "
      >
        {preparationIds.map((id, index) => (
          <div
            key={id}
            className="
              min-w-0 rounded-[var(--bmc-radius-md)]
              border border-[var(--bmc-border)]
              bg-[var(--bmc-surface)] p-4 lg:p-5
            "
          >
            <span
              aria-hidden="true"
              className="
                block text-lg font-medium
                text-[var(--bmc-blue)]
              "
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <dt className="mt-3 text-base font-semibold leading-6 text-[var(--bmc-dark)]">
              {t(`${prefix}.preparation.${id}.title`)}
            </dt>

            <dd className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {t(`${prefix}.preparation.${id}.description`)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function KontextAIProject({ product, t }) {
  return (
    <div
      className="
        mt-7 space-y-7
        border-t border-[var(--bmc-border)]
        pt-7 lg:mt-9 lg:space-y-9 lg:pt-9
      "
    >
      <ProjectScenarios product={product} t={t} />

      <ProjectPreparation t={t} />

      <p
        className="
          rounded-[var(--bmc-radius-md)]
          border-l-2 border-[var(--bmc-africa-gold)]
          bg-[var(--bmc-surface)]
          p-4 text-xs leading-6 text-[var(--bmc-muted)]
        "
      >
        {t(`${prefix}.note`)}
      </p>
    </div>
  );
}
