import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import SectionHeading from "../../../components/ui/SectionHeading.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";

import {
  DELIVERY_PRINCIPLES,
} from "../../../data/approach.js";

import {
  getPagePath,
} from "../../../data/navigation.js";

const mediaAssets = import.meta.glob(
  "../../../assets/images/africa/local-collaboration.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const collaborationImage = Object.values(mediaAssets)[0];

function CommitmentMedia({ t }) {
  const [failed, setFailed] = useState(false);

  const imageAvailable = collaborationImage && !failed;

  return (
    <div
      className="
        relative isolate flex min-h-[220px]
        flex-col justify-end overflow-hidden
        rounded-[var(--bmc-radius-xl)]
        bg-[var(--bmc-navy)]
        p-5 text-white
        sm:min-h-[240px] sm:p-6
        lg:min-h-[300px]
      "
    >
      {imageAvailable && (
        <img
          src={collaborationImage}
          alt={t("commitment.imageAlt")}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="
            absolute inset-0
            h-full w-full object-cover
          "
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: imageAvailable
            ? "linear-gradient(0deg, rgba(16,41,33,0.96), rgba(16,41,33,0.08))"
            : "linear-gradient(135deg, #102921, #234d3e)",
        }}
      />

      <div className="relative z-10">
        <span
          aria-hidden="true"
          className="
            mb-3 block h-0.5 w-12
            bg-[var(--bmc-africa-sand)]
          "
        />

        <p
          className="
            max-w-[500px]
            text-[clamp(1.3rem,2vw,1.8rem)]
            font-medium leading-[1.3]
            tracking-[-0.035em]
          "
        >
          {t("commitment.statement")}
        </p>
      </div>
    </div>
  );
}

export default function CommitmentSection() {
  const { language } = useParams();

  const { t } = useTranslation("approach", {
    lng: language,
  });

  return (
    <section
      id="commitment"
      aria-labelledby="commitment-heading"
      className="
        border-t border-[var(--bmc-border)]
        bg-[var(--bmc-africa-ivory)]
        kai-home-block py-8 lg:py-10
      "
    >
      <Container>
        <SectionHeading className="kai-home-heading"
          id="commitment-heading"
          eyebrow={t("commitment.eyebrow")}
          title={t("commitment.title")}
          description={t("commitment.description")}
        />

        <div
          className={[
            "mt-6 grid items-start gap-5",
            collaborationImage
              ? "lg:grid-cols-[0.8fr_1.2fr] lg:gap-7"
              : "",
          ].join(" ")}
        >
          {collaborationImage && <CommitmentMedia t={t} />}

          <ol
            className={[
              "grid gap-4 sm:grid-cols-2",
              collaborationImage ? "" : "xl:grid-cols-4",
            ].join(" ")}
          >
            {DELIVERY_PRINCIPLES.map((principle) => (
              <li
                key={principle.id}
                className="
                  grid grid-cols-[auto_1fr]
                  gap-3 border-t border-[var(--bmc-africa-sand)] pt-3
                  min-w-0
                  sm:gap-4
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    pt-1 text-sm font-semibold
                    tracking-[0.1em]
                    text-[#80633D]
                  "
                >
                  {principle.number}
                </span>

                <div>
                  <h3
                    className="
                      text-base font-semibold
                      leading-snug tracking-[-0.025em]
                      text-[var(--bmc-dark)]
                      lg:text-lg
                    "
                  >
                    {t(principle.titleKey)}
                  </h3>

                  <p
                    className="
                      mt-2 text-sm leading-6
                      text-[var(--bmc-muted)]
                      lg:leading-6
                    "
                  >
                    {t(principle.descriptionKey)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          className="
            mt-6 flex justify-end
            border-t border-[#D9CBB6]
            pt-4
          "
        >
          <ActionLink
            to={getPagePath(language, "approach")}
            className="w-full sm:w-auto"
          >
            {t("commitment.cta")}
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
