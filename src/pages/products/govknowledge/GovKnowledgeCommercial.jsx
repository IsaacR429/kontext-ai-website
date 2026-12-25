import { useId, useState } from "react";
import { useParams } from "react-router-dom";
import frDeployment from "../../../i18n/locales/fr/deployment.json";
import enDeployment from "../../../i18n/locales/en/deployment.json";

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
  const { language } = useParams();
  const copy = language === "en" ? enDeployment : frDeployment;
  const [active, setActive] = useState(deploymentIds[0]);
  const group = useId();
  const scenario = copy.options[active];
  const hybrid = active === "hybrid";

  return (
    <div className="relative isolate min-w-0 overflow-hidden rounded-[var(--bmc-radius-lg)] bg-[var(--bmc-navy)] p-4 text-white sm:p-5 lg:p-6">
      <div aria-hidden="true" className="regional-pattern" />

      <div className="relative z-10">
        <h4 className="text-xl font-medium tracking-tight">
          {t(key + ".title")}
        </h4>

        <fieldset className="mt-5 min-w-0">
          <legend className="mb-3 text-sm leading-6 text-white/85">
            {t(key + ".authority")}
          </legend>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {deploymentIds.map((id) => (
              <label key={id} className="relative min-w-0 cursor-pointer">
                <input
                  className="peer sr-only"
                  type="radio"
                  name={group}
                  value={id}
                  checked={active === id}
                  onChange={() => setActive(id)}
                  aria-controls={group + "-diagram"}
                />

                <span className="flex h-full min-h-14 items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-3 py-3 text-sm font-medium leading-5 transition-colors hover:bg-white/10 peer-checked:border-[var(--bmc-africa-gold)] peer-checked:bg-white peer-checked:text-[var(--bmc-navy)] peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--bmc-navy)] motion-reduce:transition-none">
                  <span
                    aria-hidden="true"
                    className="flex size-4 shrink-0 items-center justify-center rounded-full border border-current"
                  >
                    {active === id && (
                      <span className="size-2 rounded-full bg-current" />
                    )}
                  </span>

                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    {t(key + ".options." + id)}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div
          id={group + "-diagram"}
          data-diagram="gk-deployment-diagram"
          aria-live="polite"
          aria-atomic="true"
          className="mt-5 rounded-xl bg-white p-4 text-[#102921] sm:p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#20563f]">
            {copy.diagram}
          </p>

          <h5 className="mt-2 text-lg font-semibold leading-6">
            {t(key + ".options." + active)}
          </h5>

          <div
            className={
              hybrid
                ? "mt-4"
                : "mt-4 rounded-lg border border-[#20563f]/25 bg-[#f8f8f4] p-3"
            }
          >
            <div
              className={
                hybrid
                  ? "rounded-lg border border-[#20563f]/30 bg-[#f8f8f4] p-3"
                  : "rounded-lg border border-[#20563f]/15 bg-white p-3"
              }
            >
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#20563f]"
                >
                  <ellipse cx="12" cy="5" rx="8" ry="3" />
                  <path d="M4 5v14c0 4 16 4 16 0V5" />
                  <path d="M4 12c0 4 16 4 16 0" />
                </svg>

                <p className="text-sm font-semibold">
                  {copy.documents}
                </p>
              </div>

              <p className="mt-2 text-sm leading-6 text-[#40564e]">
                {scenario.documents}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex justify-center py-1 text-[#20563f]"
            >
              <svg
                viewBox="0 0 24 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-6"
              >
                <path
                  d="M12 2v22"
                  strokeDasharray={hybrid ? "3 3" : undefined}
                />
                <path d="m7 19 5 5 5-5" />
              </svg>
            </div>

            <div
              className={
                hybrid
                  ? "rounded-lg border border-dashed border-[#20563f]/60 bg-[#eef5f0] p-3"
                  : "rounded-lg border border-[#20563f]/15 bg-white p-3"
              }
            >
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#20563f]"
                >
                  <rect x="5" y="5" width="14" height="14" rx="2" />
                  <rect x="9" y="9" width="6" height="6" rx="1" />
                  <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3" />
                </svg>

                <p className="text-sm font-semibold">
                  {copy.processing}
                </p>
              </div>

              <p className="mt-2 text-sm leading-6 text-[#40564e]">
                {scenario.processing}
              </p>
            </div>
          </div>

          <div className="mt-4 border-l-2 border-[var(--bmc-africa-gold)] pl-3">
            <p className="text-sm font-semibold">
              {copy.requirements}
            </p>

            <p className="mt-1 text-sm leading-6 text-[#40564e]">
              {scenario.requirements}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-white/20 bg-white/5 p-4">
          <p className="text-sm font-semibold">
            {copy.access}
          </p>

          <p className="mt-2 text-sm leading-6 text-white/85">
            {copy.roles}
          </p>
        </div>

        <div className="mt-4 rounded-lg border border-dashed border-[var(--bmc-africa-gold)] bg-white/5 p-4">
          <p className="text-sm font-semibold text-[var(--bmc-africa-sand)]">
            {t(key + ".externalServices")}
          </p>

          <p className="mt-2 text-sm leading-6 text-white/85">
            {t(key + ".externalCondition")}
          </p>
        </div>

        <p className="mt-4 text-xs leading-6 text-white/80">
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
