const prefix = "govknowledge.commercial";

const integrationIds = Object.freeze([
  "systems",
  "information",
  "workflows",
]);

const sovereigntyIds = Object.freeze([
  "ownership",
  "residency",
  "encryption",
  "keyControl",
  "modelSeparation",
]);

const deploymentIds = Object.freeze([
  "dataCentre",
  "sovereignCloud",
  "privateCloud",
  "hybrid",
]);

const existingServiceIds = Object.freeze([
  "search",
  "manualWork",
  "handling",
  "processing",
]);

const newServiceIds = Object.freeze([
  "verification",
  "consultation",
  "requests",
  "integration",
  "publicData",
]);

const valueItems = Object.freeze([
  { id: "savings", sign: "+" },
  { id: "existingRevenue", sign: "+" },
  { id: "newRevenue", sign: "+" },
  { id: "costs", sign: "-" },
]);

function CommercialHeading({ id, section, t }) {
  const key = prefix + "." + section;

  return (
    <div className="max-w-[900px]">
      <span className="section-eyebrow">
        {t(key + ".eyebrow")}
      </span>

      <h3
        id={id}
        className="text-balance text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight tracking-tight text-[var(--bmc-dark)]"
      >
        {t(key + ".title")}
      </h3>

      <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
        {t(key + ".description")}
      </p>
    </div>
  );
}

export function IntegrationPositioning({ t }) {
  const key = prefix + ".integration";

  return (
    <section
      id="govknowledge-integration"
      aria-labelledby="govknowledge-integration-heading"
      className="mt-8 rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-5 lg:p-7"
    >
      <CommercialHeading
        id="govknowledge-integration-heading"
        section="integration"
        t={t}
      />

      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {integrationIds.map((id, index) => (
          <article
            key={id}
            className="rounded-[var(--bmc-radius-md)] border border-[var(--bmc-border)] bg-white p-4 lg:p-5"
          >
            <span
              aria-hidden="true"
              className="text-sm font-semibold text-[var(--bmc-blue)]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <h4 className="mt-3 text-base font-semibold">
              {t(key + ".principles." + id + ".title")}
            </h4>

            <p className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
              {t(key + ".principles." + id + ".description")}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs leading-6 text-[var(--bmc-muted)]">
        {t(key + ".qualification")}
      </p>

      <div className="mt-4 flex flex-wrap gap-3 border-t border-[var(--bmc-border)] pt-4">
        <a
          href="#govknowledge-governance"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
        >
          {t("pageNavigation.governance")}
          <span aria-hidden="true">&rarr;</span>
        </a>

        <a
          href="#govknowledge-measurement"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
        >
          {t(prefix + ".economicValue.eyebrow")}
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}

function DeploymentOptions({ t }) {
  const key = prefix + ".sovereignty.deployment";

  return (
    <div className="relative isolate overflow-hidden rounded-[var(--bmc-radius-lg)] bg-[var(--bmc-navy)] p-5 text-white lg:p-6">
      <div aria-hidden="true" className="regional-pattern" />

      <div className="relative z-10">
        <h4 className="text-xl font-medium tracking-tight">
          {t(key + ".title")}
        </h4>

        <div className="mt-5 rounded-md border border-white/25 bg-white/10 p-3 text-center text-sm font-semibold">
          {t(key + ".authority")}
        </div>

        <div
          aria-hidden="true"
          className="mx-auto h-5 w-px bg-[var(--bmc-blue-light)]"
        />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {deploymentIds.map((id) => (
            <div
              key={id}
              className="flex min-h-16 items-center justify-center rounded-md border border-white/20 bg-white/5 p-3 text-center text-xs font-medium leading-5"
            >
              {t(key + ".options." + id)}
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="mx-auto h-5 w-px border-l border-dashed border-[var(--bmc-africa-gold)]"
        />

        <div className="rounded-md border border-dashed border-[var(--bmc-africa-gold)] bg-white/5 p-4">
          <p className="text-sm font-semibold text-[var(--bmc-africa-sand)]">
            {t(key + ".externalServices")}
          </p>

          <p className="mt-2 text-xs leading-6 text-white/80">
            {t(key + ".externalCondition")}
          </p>
        </div>

        <p className="mt-4 text-xs leading-6 text-white/70">
          {t(key + ".qualification")}
        </p>
      </div>
    </div>
  );
}

export function DataSovereignty({ t }) {
  const key = prefix + ".sovereignty";

  return (
    <section
      id="govknowledge-sovereignty"
      aria-labelledby="govknowledge-sovereignty-heading"
      className="mb-8 lg:mb-10"
    >
      <CommercialHeading
        id="govknowledge-sovereignty-heading"
        section="sovereignty"
        t={t}
      />

      <div className="mt-5 grid items-start gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {sovereigntyIds.map((id) => (
            <article
              key={id}
              className={[
                "rounded-[var(--bmc-radius-md)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-4",
                id === "modelSeparation" ? "sm:col-span-2" : "",
              ].join(" ")}
            >
              <div
                aria-hidden="true"
                className="mb-3 h-0.5 w-7 bg-[var(--bmc-africa-gold)]"
              />

              <h4 className="text-base font-semibold">
                {t(key + ".controls." + id + ".title")}
              </h4>

              <p className="mt-2 text-sm leading-6 text-[var(--bmc-muted)]">
                {t(key + ".controls." + id + ".description")}
              </p>
            </article>
          ))}
        </div>

        <DeploymentOptions t={t} />
      </div>

      <a
        href="#govknowledge-governance-heading"
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
      >
        {t("pageNavigation.governance")}
        <span aria-hidden="true">&darr;</span>
      </a>
    </section>
  );
}

function ServiceOpportunity({ service, ids, t }) {
  const key = prefix + ".economicValue." + service;

  return (
    <article className="flex h-full min-w-0 flex-col rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-white p-5 lg:p-6">
      <h4 className="text-xl font-semibold tracking-tight">
        {t(key + ".title")}
      </h4>

      <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
        {t(key + ".description")}
      </p>

      <ul className="my-4 space-y-3">
        {ids.map((id) => (
          <li key={id} className="flex items-start gap-3 text-sm leading-6">
            <span
              aria-hidden="true"
              className="font-semibold text-[var(--bmc-blue)]"
            >
              &#10003;
            </span>

            <span>{t(key + ".opportunities." + id)}</span>
          </li>
        ))}
      </ul>

      <p className="mt-auto border-t border-[var(--bmc-border)] pt-4 text-sm font-medium leading-6 text-[var(--bmc-dark)]">
        {t(key + ".outcome")}
      </p>
    </article>
  );
}

function InstitutionalValueModel({ t }) {
  const key = prefix + ".economicValue.model";

  return (
    <div className="relative isolate overflow-hidden rounded-[var(--bmc-radius-lg)] bg-[var(--bmc-navy)] p-5 text-white lg:p-7">
      <div aria-hidden="true" className="regional-pattern" />

      <div className="relative z-10 grid items-start gap-5 xl:grid-cols-2">
        <div>
          <h4 className="text-xl font-medium tracking-tight">
            {t(key + ".title")}
          </h4>

          <ul className="mt-4 divide-y divide-white/15">
            {valueItems.map(({ id, sign }) => (
              <li
                key={id}
                className="flex items-start gap-3 py-3 text-sm leading-6"
              >
                <span
                  className={sign === "+"
                    ? "text-xl font-semibold text-[var(--bmc-blue-light)]"
                    : "text-xl font-semibold text-[var(--bmc-africa-sand)]"}
                >
                  {sign}
                </span>

                <span>{t(key + "." + id)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[var(--bmc-radius-md)] border border-white/15 bg-white/5 p-5">
          <p className="text-sm leading-7 text-white/90">
            {t(key + ".capacity")}
          </p>

          <p className="mt-4 border-t border-white/15 pt-4 text-sm leading-7 text-white/90">
            {t(key + ".publicValue")}
          </p>

          <p className="mt-4 border-t border-white/15 pt-4 text-xs leading-6 text-white/75">
            {t(key + ".qualification")}
          </p>
        </div>
      </div>
    </div>
  );
}

export function EconomicValue({ t }) {
  return (
    <section
      id="govknowledge-economic-value"
      aria-labelledby="govknowledge-economic-heading"
      className="mb-8 lg:mb-10"
    >
      <CommercialHeading
        id="govknowledge-economic-heading"
        section="economicValue"
        t={t}
      />

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <ServiceOpportunity
          service="existingServices"
          ids={existingServiceIds}
          t={t}
        />

        <ServiceOpportunity
          service="newServices"
          ids={newServiceIds}
          t={t}
        />
      </div>

      <div className="mt-4">
        <InstitutionalValueModel t={t} />
      </div>

      <a
        href="#govknowledge-measurement-heading"
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
      >
        {t("pageNavigation.evaluation")}
        <span aria-hidden="true">&darr;</span>
      </a>
    </section>
  );
}
