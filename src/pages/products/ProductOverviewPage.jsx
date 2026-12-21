import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import SectionHeading from "../../components/ui/SectionHeading.jsx";
import ActionLink from "../../components/ui/ActionLink.jsx";
import ProductBrand from "../../components/media/ProductBrand.jsx";
import ProductHeroMedia from "../../components/media/ProductHeroMedia.jsx";
import ProductSectionNavigation from "../../components/sections/ProductSectionNavigation.jsx";
import GovKnowledgeDetails from "./govknowledge/GovKnowledgeDetails.jsx";
import KontextAIDetails from "./kontextai/KontextAIDetails.jsx";

import { getProduct } from "../../data/products.js";
import { getProductInitiative } from "../../data/initiatives.js";
import { getPagePath } from "../../data/navigation.js";

import {
  getProductContactTarget,
} from "../../data/productNavigation.js";

const PRODUCT_DETAIL_SECTIONS = Object.freeze({
  govknowledge: GovKnowledgeDetails,
  kontextai: KontextAIDetails,
});

export default function ProductOverviewPage({ productId }) {
  const { language } = useParams();
  const product = getProduct(productId);
  const initiative = getProductInitiative(product.id);
  const prefix = product.translationKey;
  const ProductDetails = PRODUCT_DETAIL_SECTIONS[product.id];
  const hasConceptHero = product.id === "govknowledge" || product.id === "kontextai";

  const { t } = useTranslation(
    ["products", "common"],
    { lng: language },
  );

  return (
    <div>
      <section
        aria-labelledby="product-page-heading"
        className={hasConceptHero
          ? "bg-white py-6 lg:py-10"
          : "bg-white py-10 lg:py-14"}
      >
        <Container>
          <Link
            to={getPagePath(language, "products")}
            className="
              mb-6 inline-flex min-h-11 items-center
              gap-3 text-sm font-medium
              text-[var(--bmc-blue)]
              hover:underline
            "
          >
            <span aria-hidden="true">&larr;</span>
            {t("catalogue.backToCatalogue")}
          </Link>

          <div className={hasConceptHero
            ? "grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10"
            : ""}>
            <div className="min-w-0">
          <span className="section-eyebrow">
            {t(`${prefix}.eyebrow`)}
          </span>

          <h1
            id="product-page-heading"
            style={product.id === "govknowledge"
              ? { width: "100%", maxWidth: 320 }
              : undefined}
            className="
              max-w-[1000px] [&_img]:w-full [&_img]:max-w-[320px]
              text-[clamp(2rem,4vw,3.5rem)]
              font-medium leading-tight
              tracking-[-0.05em]
              text-[var(--bmc-dark)]
              [overflow-wrap:anywhere]
            "
          >
            <ProductBrand product={product} />
          </h1>

          <Link
            to={{
              pathname: getPagePath(language, "products"),
              hash: `#initiative-${initiative.id}`,
            }}
            className="
              mt-4 inline-flex min-h-11 items-center gap-2
              text-sm font-medium text-[#80633D]
              hover:underline
            "
          >
            {t(`${initiative.translationKey}.membershipLabel`)}
            <span aria-hidden="true">&rarr;</span>
          </Link>

          <p
            className="
              mt-5 max-w-[950px]
              text-[clamp(1.6rem,3vw,2.5rem)]
              font-medium leading-[1.25]
              tracking-[-0.04em]
              text-[var(--bmc-dark)]
            "
          >
            {t(`${prefix}.headline`)}
          </p>

          <p
            className="
              mt-4 max-w-[850px]
              text-base leading-8
              text-[var(--bmc-muted)]
              lg:text-lg lg:leading-9
            "
          >
            {t(`${prefix}.description`)}
          </p>

          {product.commercialStatus === "proposed" && (
            <p
              className="
                mt-7 max-w-[800px]
                border-l-2 border-[var(--bmc-africa-gold)]
                pl-5 text-sm leading-7
                text-[var(--bmc-muted)]
              "
            >
              {t(`${prefix}.status`)}
            </p>
          )}

          <div className="mt-7">
            <ActionLink
              to={getProductContactTarget(language, product.id)}
              className="w-full sm:w-auto"
            >
              {product.id === "govknowledge"
                ? t("common:actions.requestDemo")
                : t(`${prefix}.cta`)}
            </ActionLink>
          </div>
            </div>

            {hasConceptHero && (
              <ProductHeroMedia product={product} t={t} />
            )}
          </div>
        </Container>
      </section>

      <ProductSectionNavigation
        product={product}
        language={language}
        t={t}
      />

      <section
        aria-labelledby="product-benefits-heading"
        className={[
          "border-t border-[var(--bmc-border)] bg-[var(--bmc-surface)]",
          hasConceptHero ? "py-7 lg:py-10" : "py-12 lg:py-16",
        ].join(" ")}
      >
        <Container>
          <SectionHeading
            id="product-benefits-heading"
            className={hasConceptHero
              ? "[&_h2]:text-[clamp(1.6rem,2.8vw,2.4rem)]"
              : ""}
            title={t("catalogue.benefitsLabel")}
          />

          <ul className={hasConceptHero
            ? "mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
            : "mt-7 grid gap-4 sm:grid-cols-2"}>
            {product.benefitIds.map((benefitId, index) => (
              <li
                key={benefitId}
                className={[
                  "rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] bg-white",
                  hasConceptHero ? "p-4 lg:p-5" : "p-5 sm:p-6",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className="text-xl font-medium text-[var(--bmc-blue)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3
                  className="
                    mt-3 text-lg font-semibold
                    tracking-[-0.025em]
                    text-[var(--bmc-dark)]
                  "
                >
                  {t(`${prefix}.benefits.${benefitId}.title`)}
                </h3>

                <p
                  className={hasConceptHero
                    ? "mt-2 text-sm leading-6 text-[var(--bmc-muted)]"
                    : "mt-3 text-base leading-7 text-[var(--bmc-muted)]"}
                >
                  {t(`${prefix}.benefits.${benefitId}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {ProductDetails && (
        <ProductDetails
          product={product}
          language={language}
          t={t}
        />
      )}
    </div>
  );
}
