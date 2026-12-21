import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../ui/Container.jsx";

export default function InitiativeIntro({ initiative }) {
  const { language } = useParams();

  const { t } = useTranslation("products", {
    lng: language,
  });

  const prefix = initiative.translationKey;
  const headingId = `initiative-${initiative.id}-heading`;

  return (
    <section
      id={`initiative-${initiative.id}`}
      aria-labelledby={headingId}
      className="bg-white pt-10 pb-3 lg:pt-14 lg:pb-5"
    >
      <Container>
        <div className="max-w-[1000px]">
          <span className="section-eyebrow">
            {t(`${prefix}.eyebrow`)}
          </span>

          <h2
            id={headingId}
            className="
              mt-4 max-w-[950px]
              text-balance
              text-[clamp(1.9rem,3.4vw,3.4rem)]
              font-medium leading-[1.12]
              tracking-[-0.045em]
              text-[var(--bmc-dark)]
            "
          >
            {t(`${prefix}.title`)}
          </h2>

          <p
            className="
              mt-4 max-w-[850px]
              text-base leading-7
              text-[var(--bmc-muted)]
              lg:text-lg lg:leading-8
            "
          >
            {t(`${prefix}.description`)}
          </p>
        </div>
      </Container>
    </section>
  );
}
