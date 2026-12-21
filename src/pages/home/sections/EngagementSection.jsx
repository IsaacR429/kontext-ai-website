import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";

import {
  getPagePath,
} from "../../../data/navigation.js";

const engagementSteps = Object.freeze([
  "understand",
  "prioritize",
  "respond",
]);

export default function EngagementSection() {
  const { language } = useParams();

  const { t } = useTranslation("home", {
    lng: language,
  });

  return (
    <section
      id="engagement"
      aria-labelledby="engagement-heading"
      className="
        relative isolate overflow-hidden
        bg-[var(--bmc-dark)]
        py-10 text-white lg:py-12
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at 100% 0%,
              rgba(40,100,72,0.15),
              transparent 60%
            )
          `,
        }}
      />

      <div aria-hidden="true" className="regional-pattern" />

      <Container>
        <div className="relative z-10">
          <div
            className="
              grid items-center gap-6
              lg:grid-cols-[1fr_1fr]
              lg:gap-10
            "
          >
            {/* Invitation to an introductory conversation */}
            <div className="min-w-0">
              <span className="section-eyebrow section-eyebrow--light">
                {t("engagement.eyebrow")}
              </span>

              <h2
                id="engagement-heading"
                className="
                  max-w-[700px]
                  text-balance
                  text-[clamp(1.9rem,3.2vw,2.8rem)]
                  font-medium leading-[1.12]
                  tracking-[-0.045em]
                "
              >
                {t("engagement.title")}
              </h2>

              <p
                className="
                  mt-3 max-w-[620px]
                  text-sm leading-6
                  text-white/80
                  lg:text-base lg:leading-7
                "
              >
                {t("engagement.description")}
              </p>

              <div className="mt-5">
                <ActionLink
                  to={{
                    pathname: getPagePath(language, "contact"),
                    search: "?intent=listening",
                  }}
                  variant="light"
                  className="w-full sm:w-auto"
                >
                  {t("engagement.cta")}
                </ActionLink>
              </div>
            </div>

            {/* Initial engagement methodology */}
            <ol className="divide-y divide-white/15">
              {engagementSteps.map((step, index) => (
                <li
                  key={step}
                  className="
                    grid grid-cols-[auto_1fr]
                    gap-3 py-3
                    first:pt-0 last:pb-0
                    sm:gap-4
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      pt-1 text-lg font-medium
                      tracking-[-0.025em]
                      text-[var(--bmc-africa-sand)]
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3
                      className="
                        text-base font-semibold
                        leading-snug tracking-[-0.025em]
                        lg:text-lg
                      "
                    >
                      {t(`engagement.steps.${step}.title`)}
                    </h3>

                    <p
                      className="
                        mt-1 max-w-[560px]
                        text-sm leading-6
                        text-white/75
                        lg:leading-6
                      "
                    >
                      {t(`engagement.steps.${step}.description`)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

        </div>
      </Container>
    </section>
  );
}
