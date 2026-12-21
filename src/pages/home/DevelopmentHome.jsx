import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";

const colorTokens = [
  "--bmc-dark",
  "--bmc-navy",
  "--bmc-blue",
  "--bmc-blue-light",
  "--bmc-surface",
  "--bmc-africa-gold",
  "--bmc-africa-sand",
  "--bmc-africa-ivory",
];

export default function DevelopmentHome() {
  const { language } = useParams();

  const { t } = useTranslation("common", {
    lng: language,
  });

  return (
    <div className="bg-[var(--bmc-white)]">
      <Container>
        <div
          className="
            flex min-h-[calc(100svh_-_var(--bmc-header-height))]
            flex-col justify-center py-16
          "
        >
          <span className="section-eyebrow">
            {t("brand.name")}
          </span>

          <h1
            className="
              max-w-[850px]
              text-[clamp(2.5rem,6vw,5rem)]
              font-medium leading-[1.05]
              tracking-[-0.05em]
              text-[var(--bmc-dark)]
            "
          >
            {t("development.title")}
          </h1>

          <p
            className="
              mt-6 max-w-[640px]
              text-lg leading-8
              text-[var(--bmc-muted)]
            "
          >
            {t("development.description")}
          </p>

          <div
            className="
              mt-10 inline-flex w-fit items-center gap-3
              rounded-[var(--bmc-radius-md)]
              border border-[var(--bmc-border)]
              bg-[var(--bmc-surface)]
              px-5 py-3
            "
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--bmc-blue)]"
            />

            <span className="text-sm font-medium">
              {t("development.status")}
            </span>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {colorTokens.map((token) => (
              <div
                key={token}
                title={token}
                aria-hidden="true"
                className="
                  h-12 w-12
                  rounded-[var(--bmc-radius-sm)]
                  border border-[var(--bmc-border)]
                "
                style={{ backgroundColor: `var(${token})` }}
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}