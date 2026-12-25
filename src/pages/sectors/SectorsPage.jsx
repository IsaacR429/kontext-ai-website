import { Link, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import PageIntro from "../../components/ui/PageIntro.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import ActionLink from "../../components/ui/ActionLink.jsx";

import {
  resolveSectorSelection, SECTOR_CATALOGUE,
} from "../../data/sectors.js";

import {
  getExpertise,
} from "../../data/expertise.js";

import {
  PRODUCT_CATALOGUE,
} from "../../data/products.js";

import {
  getPagePath,
} from "../../data/navigation.js";

import { getProductPath } from "../../data/productNavigation.js";

const outcomeIds = ["first", "second", "third"];

const sectorImages = import.meta.glob(
  "../../assets/images/sectors/*.webp",
  { eager: true, query: "?url", import: "default" },
);

function SectorIndex({ language, search, selected, t }) {
  return (
    <nav
      aria-label={t("page.indexLabel")}
      className="kai-commercial-index kai-sector-index min-w-0 rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-3 lg:p-4"
    >
      <p className="section-eyebrow px-2">
        {t("page.indexLabel")}
      </p>

      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {SECTOR_CATALOGUE.map((sector) => {
          const active = sector.id === selected.id;

          return (
            <li key={sector.id}>
              <Link
                to={{
                  pathname: getPagePath(language, "sectors"),
                  search,
                  hash: `#sector-${sector.id}`,
                }}
                aria-current={active ? "location" : undefined}
                className={[
                  "flex min-h-14 items-center gap-3 rounded-[var(--bmc-radius-sm)] border px-4 py-3 transition-colors",
                  active
                    ? "border-[var(--bmc-navy)] bg-[var(--bmc-navy)] text-white"
                    : "border-transparent bg-white text-[var(--bmc-dark)] hover:border-[var(--bmc-blue)]",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={active
                    ? "text-xs font-semibold text-[var(--bmc-africa-sand)]"
                    : "text-xs font-semibold text-[var(--bmc-blue)]"}
                >
                  {sector.number}
                </span>

                <span className="flex-1 text-sm font-semibold leading-5">
                  {t(sector.titleKey)}
                </span>

                <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function RelatedOfferings({ sector, language, t }) {
  const relatedProducts = PRODUCT_CATALOGUE.filter(
    (product) => product.sectorIds.includes(sector.id),
  );

  return (
    <div
      className="
        mt-5 grid gap-6
        border-t border-[var(--bmc-border)]
        kai-related-offerings pt-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]
      "
    >
      <div>
        <h3 className="text-base font-semibold text-[var(--bmc-dark)]">
          {t("page.expertiseLabel")}
        </h3>

        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {sector.expertiseIds.map((expertiseId) => {
            const capability = getExpertise(expertiseId);

            return (
              <li key={expertiseId}>
                <Link
                  to={{
                    pathname: getPagePath(language, "expertise"),
                    hash: `#expertise-${capability.id}`,
                  }}
                  className="
                    flex h-full min-h-11 w-full items-center justify-between
                    rounded-[var(--bmc-radius-sm)]
                    border border-[var(--bmc-border)]
                    bg-white px-3 py-2 text-sm
                    leading-6 text-[var(--bmc-dark)]
                    transition-colors hover:bg-[var(--bmc-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bmc-action)]
                    hover:border-[var(--bmc-blue)]
                    hover:text-[var(--bmc-blue)]
                  "
                >
                  {t(`expertise:${capability.titleKey}`)}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {relatedProducts.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-[var(--bmc-dark)]">
            {t("page.productsLabel")}
          </h3>

          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
            {relatedProducts.map((product) => (
              <li key={product.id}>
                <Link
                  to={getProductPath(language, product.id)}
                  className="
                    flex h-full min-h-11 w-full items-center justify-between gap-3
                    rounded-[var(--bmc-radius-sm)]
                    border border-[var(--bmc-border)]
                    bg-white px-3 py-2 text-sm font-medium
                    text-[var(--bmc-dark)]
                    transition-colors hover:bg-[var(--bmc-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bmc-action)]
                    hover:border-[var(--bmc-blue)]
                    hover:text-[var(--bmc-blue)]
                  "
                >
                  {product.name}

                  <span aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function IndustryPilot({ sector, t }) {
  const prefix = "pilots." + sector.id;
  const headingId = "industry-pilot-" + sector.id;

  return (
    <section
      aria-labelledby={headingId}
      className="
        mb-7 min-w-0 rounded-xl
        border border-[var(--kai-border)]
        bg-[var(--kai-surface)]
        px-4 py-5 sm:px-6 sm:py-6
      "
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="
            h-px w-7 shrink-0
            bg-[var(--kai-gold)]
          "
        />

        <span
          className="
            text-xs font-semibold uppercase
            tracking-[0.12em]
            text-[var(--kai-action)]
          "
        >
          {t("pilots.label")}
        </span>
      </div>

      <h3
        id={headingId}
        className="
          mt-3 max-w-4xl text-balance
          text-lg font-medium leading-snug
          tracking-tight text-[var(--kai-ink)]
          sm:text-xl lg:text-2xl
        "
      >
        {t(prefix + ".question")}
      </h3>

      <details
        key={sector.id}
        className="
          group mt-4
          border-t border-[var(--kai-border)]
        "
      >
        <summary
          className="
            flex min-h-12 cursor-pointer
            list-none items-center
            justify-between gap-4
            rounded-sm pt-3
            text-sm font-semibold
            text-[var(--kai-action)]
            hover:underline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[var(--kai-action)]
            [&::-webkit-details-marker]:hidden
          "
        >
          <span>{t("pilots.toggle")}</span>

          <span
            aria-hidden="true"
            className="
              flex h-8 w-8 shrink-0
              items-center justify-center
              rounded-full border
              border-[var(--kai-border)]
              bg-white
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M5 12h14" />
              <path
                d="M12 5v14"
                className="group-open:hidden"
              />
            </svg>
          </span>
        </summary>

        <div
          className="
            mt-4 grid min-w-0 gap-5
            xl:grid-cols-2 xl:gap-8
          "
        >
          <p
            className="
              text-sm leading-7
              text-[var(--kai-text)]
            "
          >
            {t(prefix + ".scope")}
          </p>

          <div
            className="
              min-w-0 border-l-2
              border-[var(--kai-gold)]
              pl-4
            "
          >
            <h4
              className="
                text-sm font-semibold
                text-[var(--kai-ink)]
              "
            >
              {t("pilots.metrics")}
            </h4>

            <ul
              className="
                mt-2 list-disc space-y-2
                pl-4 text-sm leading-6
                text-[var(--kai-muted)]
                marker:text-[var(--kai-green)]
              "
            >
              {outcomeIds.map((id) => (
                <li key={id}>
                  {t(prefix + ".measures." + id)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </section>
  );
}

function SectorDetail({ sector, language, t }) {
  const prefix = `details.${sector.id}`;
  const anchor = `sector-${sector.id}`;
  const headingId = `${anchor}-heading`;

  const imageSource =
    sectorImages[`../../assets/images/sectors/${sector.imageName}`];

  return (
    <section
      id={anchor}
      aria-labelledby={headingId}
      className="min-w-0 overflow-hidden rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-white"
    >
      <div className="relative isolate flex min-h-[170px] items-end overflow-hidden bg-[var(--bmc-navy)] p-5 text-white lg:min-h-[200px] lg:p-7">
        {imageSource && (
          <img
            key={imageSource}
            src={imageSource}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, rgba(16,41,33,0.96), rgba(16,41,33,0.72) 65%, rgba(16,41,33,0.32)), linear-gradient(0deg, rgba(16,41,33,0.65), transparent)",
          }}
        />

        <div aria-hidden="true" className="regional-pattern" />

        <div className="relative z-10">
          <span className="section-eyebrow section-eyebrow--light">
            {sector.number} / {t(sector.titleKey)}
          </span>

          <h2
            id={headingId}
            className="max-w-[820px] text-balance text-[clamp(1.5rem,2.45vw,2.25rem)] font-medium leading-tight tracking-tight"
          >
            {t(`${prefix}.headline`)}
          </h2>
        </div>
      </div>

      <div className="grid items-start gap-6 p-5 lg:p-7 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 space-y-5">
          <div>
            <h3 className="text-base font-semibold">
              {t("page.challengeLabel")}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--bmc-muted)]">
              {t(`${prefix}.challenge`)}
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold">
              {t("page.responseLabel")}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--bmc-muted)]">
              {t(`${prefix}.response`)}
            </p>
          </div>

          <div className="rounded-lg border-l-2 border-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] px-4 py-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bmc-action)]">
              {t("expertise:page.exampleLabel")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--bmc-dark)]">
              {t(`${prefix}.example`)}
            </p>
          </div>
        </div>

        <div className="min-w-0 rounded-[var(--bmc-radius-md)] bg-[var(--bmc-navy)] p-5 text-white">
          <span
            aria-hidden="true"
            className="mb-3 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]"
          />

          <h3 className="text-base font-semibold">
            {t("page.outcomesLabel")}
          </h3>

          <ul className="mt-3 divide-y divide-white/15">
            {outcomeIds.map((outcomeId) => (
              <li
                key={outcomeId}
                className="flex items-start gap-3 py-3 text-sm leading-6 text-white/85"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--bmc-blue-light)]"
                >
                  <path
                    d="M5 12l4 4L19 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span>{t(`${prefix}.outcomes.${outcomeId}`)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-white/20 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--kai-light)]">
              {t("expertise:page.startLabel")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/90">
              {t(`${prefix}.start`)}
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 lg:px-7 lg:pb-7">
        <IndustryPilot sector={sector} t={t} />

        <RelatedOfferings
          sector={sector}
          language={language}
          t={t}
        />
      </div>
    </section>
  );
}

export default function SectorsPage() {
  const { language } = useParams();
  const { hash, search } = useLocation();
  const selected = resolveSectorSelection(hash);

  const { t } = useTranslation(
    ["sectors", "expertise", "common"],
    { lng: language },
  );

  return (
    <div>
      <PageIntro
        mediaId="sectors"
        compact
        eyebrow={t("common:navigation.sectors")}
        title={t("page.title")}
        description={t("page.description")}
      />

      <section className="bg-white py-10 lg:py-12">
        <Container>
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(260px,0.85fr)_minmax(0,2.15fr)]">
            <SectorIndex
              language={language}
              search={search}
              selected={selected}
              t={t}
            />

            <SectorDetail
              sector={selected}
              language={language}
              t={t}
            />
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="sectors-contact-heading"
        className="bg-[var(--bmc-africa-ivory)] py-8 lg:py-12"
      >
        <Container>
          <div
            className="
              flex flex-col items-start justify-between
              gap-8 lg:flex-row lg:items-center
            "
          >
            <SectionHeading
              id="sectors-contact-heading"
              className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
              title={t("page.closingTitle")}
              description={t("page.closingDescription")}
            />

            <ActionLink
              to={{
                pathname: getPagePath(language, "contact"),
                search: "?intent=listening",
              }}
              className="w-full shrink-0 sm:w-auto"
            >
              {t("common:actions.listeningSession")}
            </ActionLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
