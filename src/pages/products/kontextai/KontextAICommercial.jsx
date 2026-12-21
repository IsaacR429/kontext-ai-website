const prefix = "kontextai.commercial";

const pillarIds = Object.freeze([
  "lifecycle",
  "quality",
  "sovereignty",
  "integration",
  "economics",
  "autonomy",
]);

export default function KontextAICommercial({ t }) {
  return (
    <section
      id="kontextai-commercial-value"
      aria-labelledby="kontextai-commercial-heading"
      className="mt-7 border-t border-[var(--bmc-border)] pt-7 lg:mt-9 lg:pt-9"
    >
      <span className="section-eyebrow">
        {t(prefix + ".eyebrow")}
      </span>

      <h3
        id="kontextai-commercial-heading"
        className="max-w-[850px] text-balance text-[clamp(1.5rem,2.7vw,2.15rem)] font-medium leading-tight tracking-tight text-[var(--bmc-dark)]"
      >
        {t(prefix + ".title")}
      </h3>

      <p className="mt-3 max-w-[850px] text-sm leading-7 text-[var(--bmc-muted)]">
        {t(prefix + ".description")}
      </p>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {pillarIds.map((id, index) => {
          const integration = id === "integration";

          return (
            <li
              key={id}
              className={[
                "relative isolate min-w-0 overflow-hidden rounded-[var(--bmc-radius-lg)] border p-5",
                integration
                  ? "border-[var(--bmc-navy)] bg-[var(--bmc-navy)] text-white"
                  : "border-[var(--bmc-border)] bg-[var(--bmc-surface)]",
              ].join(" ")}
            >
              {integration && (
                <div aria-hidden="true" className="regional-pattern" />
              )}

              <div className="relative z-10">
                <span
                  aria-hidden="true"
                  className={integration
                    ? "text-xl font-medium text-[var(--bmc-blue-light)]"
                    : "text-xl font-medium text-[var(--bmc-blue)]"}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h4 className="mt-3 text-lg font-semibold leading-6 tracking-tight">
                  {t(prefix + ".pillars." + id + ".title")}
                </h4>

                <p className={integration
                  ? "mt-3 text-sm leading-6 text-white/80"
                  : "mt-3 text-sm leading-6 text-[var(--bmc-muted)]"}
                >
                  {t(prefix + ".pillars." + id + ".description")}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 border-l-2 border-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] p-4">
        <p className="text-xs leading-6 text-[var(--bmc-muted)]">
          {t(prefix + ".qualification")}
        </p>

        <a
          href="#kontextai-preparation"
          className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
        >
          {t("kontextai.project.preparationTitle")}
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
