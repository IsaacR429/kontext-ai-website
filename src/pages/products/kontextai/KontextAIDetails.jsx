import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container.jsx";
import SectionHeading from "../../../components/ui/SectionHeading.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";
import ProductPreview from "../../../components/media/ProductPreview.jsx";
import processingImage from "../../../assets/images/products/capture-hub-processing.webp";
import KontextAIProject from "./KontextAIProject.jsx";
import KontextAICommercial from "./KontextAICommercial.jsx";

import {
  getProductPath,
  getProductContactTarget,
} from "../../../data/productNavigation.js";

const prefix = "kontextai.detailPage";

const objectiveIds = Object.freeze([
  "preservation",
  "accessibility",
  "continuity",
]);

const visualStepIds = Object.freeze([
  "capture",
  "structure",
  "delivery",
]);

function DocumentaryObjectives({ t }) {
  return (
    <ol
      className="
        mt-5 grid gap-px overflow-hidden
        rounded-[var(--bmc-radius-lg)]
        border border-[var(--bmc-border)]
        bg-[var(--bmc-border)]
        lg:grid-cols-3
      "
    >
      {objectiveIds.map((id, index) => (
        <li
          key={id}
          className="
            relative flex min-w-0 flex-col
            border-t-2 border-[var(--bmc-africa-gold)]
            bg-[var(--bmc-surface)] p-5 lg:p-6
          "
        >
          <span
            aria-hidden="true"
            className="
              text-xl font-medium
              text-[var(--bmc-blue)]
            "
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {index < objectiveIds.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute right-5 top-5 hidden text-xl text-[var(--bmc-africa-gold)] lg:block"
            >
              &rarr;
            </span>
          )}

          <h3
            className="
              mt-3 text-lg
              font-semibold leading-snug
              tracking-[-0.035em]
              text-[var(--bmc-dark)]
            "
          >
            {t(`${prefix}.objectives.${id}.title`)}
          </h3>

          <p
            className="
              mt-3 text-sm leading-7
              text-[var(--bmc-muted)]
            "
          >
            {t(`${prefix}.objectives.${id}.description`)}
          </p>
        </li>
      ))}
    </ol>
  );
}

function CaptureProjectPreview({ product, t }) {
  return (
    <section
      id="kontextai-project-preview"
      aria-labelledby="kontextai-preview-heading"
      className="mt-7 lg:mt-9"
    >
      <h3
        id="kontextai-preview-heading"
        className="
          max-w-[850px]
          text-[clamp(1.5rem,2.7vw,2.15rem)]
          font-medium leading-snug
          tracking-[-0.035em]
          text-[var(--bmc-dark)]
        "
      >
        {t(`${prefix}.previewTitle`)}
      </h3>

      <p className="mb-5 mt-3 max-w-[850px] text-sm leading-7 text-[var(--bmc-muted)]">
        {t(`${prefix}.previewDescription`)}
      </p>

      <ProductPreview
        product={product}
        alt={t("kontextai.visual.imageAlt")}
        compact
        integrated
        showImage={false}
      >
        <div className="grid w-full lg:grid-cols-[1.05fr_0.95fr]">
          <figure className="relative min-w-0 overflow-hidden lg:min-h-[320px]">
            <img
              src={processingImage}
              alt=""
              loading="lazy"
              decoding="async"
              className="block aspect-[3/2] w-full object-cover lg:absolute lg:inset-0 lg:h-full lg:aspect-auto"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[var(--bmc-navy)] to-transparent lg:block"
            />

            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-3 pt-8 text-xs leading-5 text-white">
              {t("homepageMedia.illustration")}
            </figcaption>
          </figure>

          <div className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden p-6 sm:p-8 lg:p-9">
            <div
              aria-hidden="true"
              className="regional-pattern"
            />

            <div className="relative z-10">
              <h4 className="mb-6 text-lg font-medium leading-snug tracking-tight text-white">
                {t("kontextai.visual.title")}
              </h4>

              <ol className="relative grid gap-5 before:absolute before:bottom-5 before:left-5 before:top-5 before:w-px before:bg-[var(--bmc-africa-gold)] before:opacity-50">
                {visualStepIds.map((stepId, index) => (
                  <li
                    key={stepId}
                    className="relative flex min-w-0 items-center gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--bmc-africa-gold)] bg-[var(--bmc-navy)] text-sm font-semibold text-[var(--bmc-africa-sand)]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="text-sm font-medium leading-6 text-white sm:text-base">
                      {t(`kontextai.visual.steps.${stepId}`)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </ProductPreview>
    </section>
  );
}

export default function KontextAIDetails({
  product,
  language,
  t,
}) {
  return (
    <>
      <section
        id="kontextai-documentary-value"
        aria-labelledby="kontextai-documentary-heading"
        className="
          border-t border-[var(--bmc-border)]
          bg-white py-7 lg:py-10
        "
      >
        <Container>
          <SectionHeading
            id="kontextai-documentary-heading"
            className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
            title={t(`${prefix}.title`)}
            description={t(`${prefix}.description`)}
          />

          <DocumentaryObjectives t={t} />

          <CaptureProjectPreview
            product={product}
            t={t}
          />

          <KontextAICommercial t={t} />

          <KontextAIProject
            product={product}
            t={t}
          />
        </Container>
      </section>

      <section
        id="kontextai-complementarity"
        aria-labelledby="kontextai-complementarity-heading"
        className="border-t border-[var(--bmc-border)] bg-[var(--bmc-surface)] py-7 lg:py-10"
      >
        <Container>
          <SectionHeading
            id="kontextai-complementarity-heading"
            eyebrow={t("catalogue.independentTitle")}
            title={t("kontextai.journey.title")}
            description={t("kontextai.independence")}
            className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
          />

          <div className="mt-5 overflow-hidden rounded-[var(--bmc-radius-xl)] border border-[var(--bmc-border)] bg-white shadow-sm">
            <div className="grid lg:grid-cols-2">
              <article className="relative flex min-w-0 flex-col border-b border-[var(--bmc-border)] bg-[var(--bmc-surface)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="text-3xl font-medium tracking-tight text-[#80633d]">
                    01
                  </span>

                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#80633d]" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M3 12h18M8 7h8M8 17h8" />
                  </svg>
                </div>

                <span aria-hidden="true" className="mt-5 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]" />

                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#80633d]">
                  {t("kontextai.journey.captureLabel")}
                </p>

                <h3 className="mt-3 text-[clamp(1.3rem,2vw,1.8rem)] font-semibold tracking-tight text-[var(--bmc-dark)]">
                  {product.name}
                </h3>

                <p className="mt-3 max-w-[540px] text-sm leading-7 text-[var(--bmc-muted)]">
                  {t("kontextai.journey.captureDescription")}
                </p>

                <div className="mt-auto pt-5">
                  <div className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-[#80633d]">
                    {t("kontextai.journey.transition")}
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 rotate-90 lg:rotate-0">
                      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </article>

              <article className="flex min-w-0 flex-col bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="text-3xl font-medium tracking-tight text-[var(--bmc-blue)]">
                    02
                  </span>

                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[var(--bmc-blue)]" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <circle cx="5" cy="5" r="2" />
                    <circle cx="19" cy="5" r="2" />
                    <circle cx="5" cy="19" r="2" />
                    <circle cx="19" cy="19" r="2" />
                    <path d="m6.5 6.5 3.4 3.4m7.6-3.4-3.4 3.4m-7.6 7.6 3.4-3.4m7.6 3.4-3.4-3.4" />
                  </svg>
                </div>

                <span aria-hidden="true" className="mt-5 block h-0.5 w-8 bg-[var(--bmc-blue)]" />

                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--bmc-blue)]">
                  {t("kontextai.journey.knowledgeLabel")}
                </p>

                <h3 className="mt-3 text-[clamp(1.3rem,2vw,1.8rem)] font-semibold tracking-tight text-[var(--bmc-dark)]">
                  GovKnowledge
                </h3>

                <p className="mt-3 max-w-[540px] text-sm leading-7 text-[var(--bmc-muted)]">
                  {t("kontextai.journey.knowledgeDescription")}
                </p>

                <div className="mt-auto pt-5">
                  <Link
                    to={getProductPath(language, "govknowledge")}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--bmc-blue)] hover:underline"
                  >
                    {t("catalogue.details", { product: "GovKnowledge" })}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            </div>

            <div className="relative isolate overflow-hidden bg-[var(--bmc-navy)] px-6 py-5 text-white sm:px-8 sm:py-6">
              <div aria-hidden="true" className="regional-pattern" />

              <div className="relative z-10 grid gap-3 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-8">
                <div>
                  <span aria-hidden="true" className="mb-3 block h-0.5 w-8 bg-[var(--bmc-africa-gold)]" />

                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("kontextai.journey.foundationTitle")}
                  </h3>

                  <p className="mt-2 text-xs font-semibold leading-5 text-[var(--bmc-africa-sand)]">
                    {t("kontextai.commercial.pillars.integration.title")}
                  </p>
                </div>

                <p className="text-sm leading-7 text-white/80">
                  {t("kontextai.journey.foundationDescription")}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="kontextai-contact-heading"
        className="relative isolate overflow-hidden bg-[var(--bmc-navy)] py-8 text-white lg:py-12"
      >
        <div aria-hidden="true" className="regional-pattern" />

        <Container className="relative z-10">
          <div
            className="
              flex flex-col items-start
              justify-between gap-5
              lg:flex-row lg:items-center
            "
          >
            <SectionHeading
              id="kontextai-contact-heading"
              theme="dark"
              className="[&_h2]:text-[clamp(1.6rem,3vw,2.5rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
              title={t(`${prefix}.closingTitle`)}
              description={t(`${prefix}.closingDescription`)}
            />

            <ActionLink
              to={getProductContactTarget(language, product.id)}
              variant="secondary"
              className="w-full shrink-0 sm:w-auto"
            >
              {t("kontextai.cta")}
            </ActionLink>
          </div>
        </Container>
      </section>
    </>
  );
}
