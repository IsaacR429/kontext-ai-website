import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import SectionHeading from "../../../components/ui/SectionHeading.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";

import { SECTOR_CATALOGUE } from "../../../data/sectors.js";
import { getPagePath } from "../../../data/navigation.js";

const sectorImages = import.meta.glob(
  "../../../assets/images/sectors/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const imageDirectory = "../../../assets/images/sectors/";

function SectorPanel({
  sector,
  language,
  className,
  title,
  description,
}) {
  const imageSource =
    sectorImages[`${imageDirectory}${sector.imageName}`];

  return (
    <li className={className}>
      <Link
        to={{
          pathname: getPagePath(language, "sectors"),
          hash: `#sector-${sector.id}`,
        }}
        className="
          group relative isolate flex h-full
          min-h-[190px] flex-col justify-between
          overflow-hidden rounded-[var(--bmc-radius-lg)]
          bg-[var(--bmc-navy)] p-5 text-white
          lg:min-h-[220px] lg:p-6
        "
        style={{
          background: "linear-gradient(135deg, #173b32, #234d3e)",
        }}
      >
        {imageSource && (
          <img
            src={imageSource}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="
              absolute inset-0 h-full w-full
              object-cover object-center
              transition-transform duration-500
              motion-safe:group-hover:scale-105
            "
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              0deg,
              rgba(16,41,33,0.98) 0%,
              rgba(16,41,33,0.85) 40%,
              rgba(16,41,33,0.40) 100%
            )`,
          }}
        />

        <div
          aria-hidden="true"
          className="
            relative z-10 flex items-center
            justify-between text-[var(--bmc-blue-light)]
          "
        >
          <span className="flex items-center gap-2 text-xs font-semibold">
            <span className="h-px w-5 bg-[var(--bmc-africa-sand)]" />
            {sector.number}
          </span>

          <span className="text-xl">&rarr;</span>
        </div>

        <div className="relative z-10 mt-6">
          <h3 className="text-xl font-medium leading-snug tracking-tight">
            {title}
          </h3>

          <p className="mt-2 max-w-[520px] text-sm leading-6 text-white/80">
            {description}
          </p>
        </div>
      </Link>
    </li>
  );
}

export default function SectorsSection() {
  const { language } = useParams();

  const { t } = useTranslation("sectors", {
    lng: language,
  });

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      className="
        border-t border-[var(--bmc-border)]
        bg-[var(--bmc-surface)]
        kai-home-block py-8 lg:py-10
      "
    >
      <Container>
        <SectionHeading className="kai-home-heading"
          id="sectors-heading"
          eyebrow={t("overview.eyebrow")}
          title={t("overview.title")}
          description={t("overview.description")}
        />

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {SECTOR_CATALOGUE.map((sector, index) => (
            <SectorPanel
              key={sector.id}
              sector={sector}
              language={language}
              className={
                index < 3
                  ? "lg:col-span-2"
                  : index === 4
                    ? "sm:col-span-2 lg:col-span-3"
                    : "lg:col-span-3"
              }
              title={t(sector.titleKey)}
              description={t(sector.descriptionKey)}
            />
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <ActionLink
            to={getPagePath(language, "sectors")}
            className="w-full sm:w-auto"
          >
            {t("overview.cta")}
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
