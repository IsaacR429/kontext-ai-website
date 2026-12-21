import GovKnowledgeIntelligence from "./GovKnowledgeIntelligence.jsx";
import Container from "../../../components/ui/Container.jsx";
import SectionHeading from "../../../components/ui/SectionHeading.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";
import ProductPreview from "../../../components/media/ProductPreview.jsx";
import { ProductConcept } from "../../../components/media/ProductVideoBand.jsx";
import GovKnowledgeVision from "./GovKnowledgeVision.jsx";
import GovKnowledgeExperience from "./GovKnowledgeExperience.jsx";
import GovKnowledgeEvaluation from "./GovKnowledgeEvaluation.jsx";
import { IntegrationPositioning } from "./GovKnowledgeCommercial.jsx";

import {
  getProductContactTarget,
} from "../../../data/productNavigation.js";

const prefix = "govknowledge.detailPage";

function InstitutionalContext({ t }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {["challenge", "adaptability"].map((topic) => (
        <div
          key={topic}
          className="
            rounded-r-[var(--bmc-radius-lg)]
            border-l-2 border-[var(--bmc-africa-gold)]
            bg-[var(--bmc-surface)] p-5 lg:p-6
          "
        >
          <h3
            className="
              text-[clamp(1.15rem,2vw,1.4rem)]
              font-semibold leading-snug
              tracking-[-0.03em]
              text-[var(--bmc-dark)]
            "
          >
            {t(`${prefix}.${topic}Title`)}
          </h3>

          <p
            className="
              mt-3 max-w-[650px]
              text-sm leading-7
              text-[var(--bmc-muted)]
            "
          >
            {t(`${prefix}.${topic}`)}
          </p>
        </div>
      ))}
    </div>
  );
}

function DemonstrationPreview({ product, language, t }) {
  return (
    <div className="mt-6 lg:mt-8">
      <ProductPreview
        product={product}
        showImage={false}
        compact
        alt={t("govknowledge.visual.imageAlt")}
      >
        <div className="w-full max-w-[900px] px-2 py-3">
          <h3 className="mb-4 text-center text-lg font-medium tracking-tight text-white lg:text-xl">
            {t(`${prefix}.previewTitle`)}
          </h3>

          <ProductConcept product={product} t={t} />

          <p className="mt-3 text-center text-xs text-white/70">
            {t("homepageMedia.illustration")}
          </p>
        </div>
      </ProductPreview>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[700px] text-sm leading-7 text-[var(--bmc-muted)]">
          {t(`${prefix}.previewDescription`)}
        </p>

        <ActionLink
          to={getProductContactTarget(language, product.id)}
          variant="secondary"
          className="w-full shrink-0 sm:w-auto"
        >
          {t("common:actions.requestDemo")}
        </ActionLink>
      </div>
    </div>
  );
}

export default function GovKnowledgeDetails({
  product,
  language,
  t,
}) {
  return (
    <>
      <section
        id="govknowledge-institutional-value"
        aria-labelledby="govknowledge-institutional-heading"
        className="
          border-t border-[var(--bmc-border)]
          bg-white py-10 lg:py-12
        "
      >
        <Container>
          <SectionHeading
            id="govknowledge-institutional-heading"
            className="[&_h2]:text-[clamp(1.8rem,3vw,2.6rem)] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7"
            title={t(`${prefix}.title`)}
            description={t(`${prefix}.description`)}
          />

          <div className="mt-6 lg:mt-8">
            <InstitutionalContext t={t} />
          </div>

          <IntegrationPositioning t={t} />

          <div id="govknowledge-demonstration">
            <DemonstrationPreview
              product={product}
              language={language}
              t={t}
            />
          </div>

          <GovKnowledgeIntelligence t={t} />

          <GovKnowledgeExperience
            product={product}
            language={language}
            t={t}
          />

          <GovKnowledgeEvaluation t={t} />

          <div id="govknowledge-vision">
            <GovKnowledgeVision />
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="govknowledge-contact-heading"
        className="
          relative isolate overflow-hidden
          bg-[var(--bmc-navy)] py-8 text-white lg:py-12
        "
      >
        <div aria-hidden="true" className="regional-pattern" />
        <Container>
          <div
            className="
              relative z-10 flex flex-col items-start
              justify-between gap-5
              lg:flex-row lg:items-center
            "
          >
            <div className="max-w-[850px]">
              <h2
                id="govknowledge-contact-heading"
                className="text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight tracking-tight text-white"
              >
                {t(`${prefix}.closingTitle`)}
              </h2>

              <p className="mt-3 text-sm leading-7 text-white/80">
                {t(`${prefix}.closingDescription`)}
              </p>
            </div>

            <ActionLink
              to={getProductContactTarget(language, product.id)}
              className="w-full shrink-0 sm:w-auto bg-white! text-[var(--bmc-dark)]! hover:bg-[var(--bmc-surface)]!"
            >
              {t("common:actions.requestDemo")}
            </ActionLink>
          </div>
        </Container>
      </section>
    </>
  );
}
