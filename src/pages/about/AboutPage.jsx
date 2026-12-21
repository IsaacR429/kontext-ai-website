import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import PageIntro from "../../components/ui/PageIntro.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import ActionLink from "../../components/ui/ActionLink.jsx";
import AboutTeam from "./AboutTeam.jsx";

import {
  CORPORATE_VALUES,
} from "../../data/about.js";


import { getPagePath } from "../../data/navigation.js";
import { getInitiative } from "../../data/initiatives.js";

const initiative = getInitiative("kontextai");

const initiativeLogos = import.meta.glob(
  "../../assets/branding/initiatives/*.webp",
  { eager: true, query: "?url", import: "default" },
);

const initiativeLogo =
  initiativeLogos["../../assets/branding/" + initiative.logoPath];

const locationImages = import.meta.glob(
  "../../assets/images/about/regional-collaboration.webp",
  { eager: true, query: "?url", import: "default" },
);

function RegionalPresence({ t }) {
  const [failed, setFailed] = useState(false);

  const source =
    locationImages["../../assets/images/about/regional-collaboration.webp"];

  return (
    <div className={[
      "mt-6 grid overflow-hidden rounded-[var(--bmc-radius-lg)]",
      "border border-[var(--bmc-border)] bg-white",
      source && !failed ? "lg:grid-cols-2" : "",
    ].join(" ")}>
      <div className="flex flex-col justify-center border-l-2 border-[var(--bmc-africa-gold)] p-5 lg:p-7">
        <span
          aria-hidden="true"
          className="mb-4 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]"
        />

        <h3 className="text-[clamp(1.25rem,2vw,1.65rem)] font-semibold tracking-tight text-[var(--bmc-dark)]">
          {t("presence.regionTitle")}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[var(--bmc-muted)]">
          {t("presence.regionDescription")}
        </p>
      </div>

      {source && !failed && (
        <div className="relative min-h-[180px] overflow-hidden">
          <img
            src={source}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="aspect-video h-full w-full object-cover"
          />
        </div>
      )}
    </div>
  );
}


export default function AboutPage() {
  const { language } = useParams();
  const { t } = useTranslation(["about", "common", "products"], { lng: language });

  return (
    <>
      <PageIntro
        mediaId="about"
        compact
        eyebrow={t("common:navigation.about")}
        title={t("page.title")}
        description={t("page.description")}
      />

      <section
        aria-labelledby="about-identity-heading"
        className="bg-white py-8 lg:py-12"
      >
        <Container>
          <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
            <SectionHeading
              id="about-identity-heading"
              className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-4 [&_p]:text-base [&_p]:leading-7"
              title={t("identity.title")}
              description={t("identity.description")}
            />

            <div className="rounded-[var(--bmc-radius-lg)] border-l-2 border-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] p-5 lg:p-7">
              <SectionHeading
                id="about-vision-heading"
                className="[&_h2]:text-[clamp(1.6rem,2.7vw,2.3rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
                title={t("vision.title")}
                description={t("vision.description")}
              />

              <ActionLink
                to={getPagePath(language, "approach")}
                className="mt-6"
              >
                {t("common:navigation.approach")}
              </ActionLink>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="corporate-values"
        aria-labelledby="about-values-heading"
        className="relative isolate overflow-hidden bg-[var(--bmc-navy)] py-8 text-white lg:py-12"
      >
        <div aria-hidden="true" className="regional-pattern" />
        <Container className="relative z-10">
          <SectionHeading
            id="about-values-heading"
            theme="dark"
            className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
            title={t("values.title")}
            description={t("values.description")}
          />

          <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CORPORATE_VALUES.map((value) => (
              <li key={value.id} className="rounded-[var(--bmc-radius-md)] border border-white/15 bg-white/5 p-4 lg:p-5">
                <span aria-hidden="true" className="text-sm text-[var(--bmc-blue-soft)]">
                  {value.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold">
                  {t(value.titleKey)}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  {t(value.descriptionKey)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="locations"
        aria-labelledby="about-presence-heading"
        className="bg-[var(--bmc-surface)] py-8 lg:py-12"
      >
        <Container>
          <SectionHeading
            id="about-presence-heading"
            className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
            title={t("presence.title")}
            description={t("presence.description")}
          />

          <RegionalPresence t={t} />
        </Container>
      </section>


      <AboutTeam language={language} t={t} />

      <section
        aria-labelledby="about-initiative-heading"
        className="border-t border-[var(--bmc-border)] bg-white py-8 lg:py-12"
      >
        <Container>
          <div className="grid items-center gap-6 rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-5 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:p-7">
            <div>
              <SectionHeading
                id="about-initiative-heading"
                eyebrow={t("products:initiatives.kontextai.eyebrow")}
                title={t("initiative.title")}
                description={t("initiative.description")}
                className="[&_h2]:text-[clamp(1.6rem,2.8vw,2.3rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
              />

              <ActionLink
                to={{
                  pathname: getPagePath(language, "products"),
                  hash: `#initiative-${initiative.id}`,
                }}
                className="mt-5"
              >
                {t("initiative.link")}
              </ActionLink>
            </div>

            <div className="flex min-w-0 items-center justify-center rounded-[var(--bmc-radius-md)] bg-white p-6 lg:p-8">
              {initiativeLogo ? (
                <img
                  src={initiativeLogo}
                  alt={initiative.name}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full max-w-[320px] object-contain"
                />
              ) : (
                <span className="text-2xl font-medium text-[var(--bmc-dark)]">
                  {initiative.name}
                </span>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="about-contact-heading"
        className="relative isolate overflow-hidden bg-[var(--bmc-navy)] py-8 text-white lg:py-12"
      >
        <div aria-hidden="true" className="regional-pattern" />

        <Container className="relative z-10">
          <div className="grid items-center gap-5 lg:grid-cols-[1fr_auto]">
            <SectionHeading
              id="about-contact-heading"
              theme="dark"
              className="[&_h2]:text-[clamp(1.6rem,3vw,2.5rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
              title={t("closing.title")}
              description={t("closing.description")}
            />

            <ActionLink
              to={{
                pathname: getPagePath(language, "contact"),
                search: "?intent=listening",
              }}
              variant="secondary"
            >
              {t("common:actions.listeningSession")}
            </ActionLink>
          </div>
        </Container>
      </section>
    </>
  );
}
