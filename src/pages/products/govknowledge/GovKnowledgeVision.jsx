import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  GOVKNOWLEDGE_VISION_STAGES,
} from "../../../data/products.js";

export default function GovKnowledgeVision() {
  const { language } = useParams();

  const { t } = useTranslation("products", {
    lng: language,
  });

  const prefix = "govknowledge.vision";

  return (
    <div
      className="
        mt-7 border-t border-[var(--bmc-border)]
        pt-7 lg:mt-9 lg:pt-9
      "
    >
      {/* Strategic product vision */}
      <div className="max-w-[900px]">
        <span className="section-eyebrow">
          {t(`${prefix}.eyebrow`)}
        </span>

        <h3
          className="
            text-balance
            text-[clamp(1.5rem,2.7vw,2.25rem)]
            font-medium leading-[1.12]
            tracking-[-0.045em] text-[var(--bmc-dark)]
          "
        >
          {t(`${prefix}.title`)}
        </h3>

        <p
          className="
            mt-3 max-w-[850px]
            text-sm leading-7
            text-[var(--bmc-muted)]
          "
        >
          {t(`${prefix}.description`)}
        </p>
      </div>

      {/* Progressive product capability layers */}
      <ol
        className="
          mt-5 grid gap-px overflow-hidden
          rounded-[var(--bmc-radius-lg)]
          border border-[var(--bmc-border)]
          bg-[var(--bmc-border)]
          sm:grid-cols-2 xl:grid-cols-4
        "
      >
        {GOVKNOWLEDGE_VISION_STAGES.map((stage, index) => {
          const foundation =
            stage.status === "foundation";

          return (
            <li
              key={stage.id}
              className={[
                "flex min-w-0 flex-col border-t-2 p-4 lg:p-5",
                foundation
                  ? "border-[var(--bmc-blue)] bg-[var(--bmc-surface)]"
                  : "border-transparent bg-white",
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="
                    text-2xl font-medium
                    tracking-[-0.05em]
                    text-[var(--bmc-blue)]
                  "
                >
                  {stage.number}
                </span>

                {index < GOVKNOWLEDGE_VISION_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden text-xl text-[var(--bmc-africa-gold)] xl:inline"
                  >
                    &rarr;
                  </span>
                )}
              </div>

              <p
                className={[
                  "mt-3 text-xs font-semibold leading-5",
                  foundation
                    ? "text-[var(--bmc-blue)]"
                    : "text-[#80633D]",
                ].join(" ")}
              >
                {t(`${prefix}.status.${stage.status}`)}
              </p>

              <h4
                className="
                  mt-2 text-base font-semibold
                  leading-snug tracking-[-0.025em]
                  text-[var(--bmc-dark)]
                "
              >
                {t(`${prefix}.stages.${stage.id}.title`)}
              </h4>

              <p
                className="
                  mt-3 text-sm leading-6
                  text-[var(--bmc-muted)]
                "
              >
                {t(`${prefix}.stages.${stage.id}.description`)}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Cross-cutting product principles */}
      <div
        className="
          mt-5 grid gap-3
          border-t border-[var(--bmc-border)] pt-5
          lg:grid-cols-2
        "
      >
        {["security", "efficiency"].map((principle) => (
          <div
            key={principle}
            className="
              rounded-r-[var(--bmc-radius-md)]
              border-l-2 border-[var(--bmc-africa-gold)]
              bg-[var(--bmc-surface)] p-4 lg:p-5
            "
          >
            <h4
              className="
                text-lg font-medium
                leading-snug tracking-[-0.025em]
                text-[#80633D]
              "
            >
              {t(`${prefix}.${principle}.title`)}
            </h4>

            <p
              className="
                mt-2 max-w-[640px]
                text-sm leading-6
                text-[var(--bmc-muted)]
              "
            >
              {t(`${prefix}.${principle}.description`)}
            </p>

            <a
              href={principle === "security"
                ? "#govknowledge-sovereignty"
                : "#govknowledge-economic-value"}
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
            >
              {t(principle === "security"
                ? "govknowledge.commercial.sovereignty.eyebrow"
                : "govknowledge.commercial.economicValue.eyebrow")}
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
