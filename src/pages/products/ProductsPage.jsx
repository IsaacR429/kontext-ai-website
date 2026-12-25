import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import PageIntro from "../../components/ui/PageIntro.jsx";
import ActionLink from "../../components/ui/ActionLink.jsx";
import ProductBrand from "../../components/media/ProductBrand.jsx";
import ProductVideoBand, { ProductConcept } from "../../components/media/ProductVideoBand.jsx";

import InitiativeIntro from "../../components/sections/InitiativeIntro.jsx";

import {
  getInitiative,
  getInitiativeProducts,
} from "../../data/initiatives.js";

import {
  getProductPath,
} from "../../data/productNavigation.js";

const initiative = getInitiative("kontextai");
const initiativeProducts = getInitiativeProducts(initiative.id);

const comparisonIds = Object.freeze([
  "startingPoint",
  "objective",
  "engagement",
]);

function ProductCard({ product, language, t }) {
  const prefix = product.translationKey;
  const headingId = `catalogue-${product.id}-heading`;

  return (
    <article
      id={product.id}
      aria-labelledby={headingId}
      className="
        kai-catalogue-card flex h-full min-w-0 flex-col
        overflow-hidden rounded-[var(--bmc-radius-lg)]
        border border-[var(--bmc-border)]
        bg-white p-5 lg:p-6
      "
    >
      <span className="section-eyebrow">
        {t(`${prefix}.eyebrow`)}
      </span>

      <h2
        id={headingId}
        className="
          flex min-h-[72px] items-center [&_img]:max-w-[240px] [&_img]:max-h-[64px] [&_img]:object-contain
          text-2xl
          font-medium leading-tight
          tracking-[-0.04em]
          text-[var(--bmc-dark)]
          [overflow-wrap:anywhere]
        "
      >
        <ProductBrand product={product} />
      </h2>

      <div className="mt-3">
        <ProductVideoBand product={product} t={t}>
          <ProductConcept product={product} t={t} />
        </ProductVideoBand>
      </div>

      <div className="kai-catalogue-comparison mt-5">
        <p
          className="
            text-xl
            font-medium leading-[1.35]
            tracking-[-0.035em]
            text-[var(--bmc-dark)]
          "
        >
          {t(`comparison.${product.id}.question`)}
        </p>

        <dl className="mt-2 divide-y divide-[var(--bmc-border)]">
          {comparisonIds.map((id) => (
            <div key={id} className="py-3">
              <dt className="text-sm font-semibold text-[var(--bmc-dark)]">
                {t(`comparison.labels.${id}`)}
              </dt>

              <dd className="mt-1 text-sm leading-6 text-[var(--bmc-muted)]">
                {t(`comparison.${product.id}.${id}`)}
              </dd>
            </div>
          ))}
        </dl>

        {product.commercialStatus === "proposed" && (
          <p
            className="
              mt-3 border-l-2
              border-[var(--bmc-africa-gold)]
              pl-3 text-sm leading-6
              text-[var(--bmc-muted)]
            "
          >
            {t(`${prefix}.status`)}
          </p>
        )}
      </div>

      <div className="mt-auto pt-4">
        <ActionLink
          to={getProductPath(language, product.id)}
          className="w-full justify-center text-center"
        >
          {t("catalogue.details", {
            product: product.name,
          })}
        </ActionLink>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const { language } = useParams();

  const { t } = useTranslation(
    ["products", "common"],
    { lng: language },
  );

  return (
    <div>
      <PageIntro
        compact
        eyebrow={t("common:navigation.products")}
        title={t("catalogue.title")}
        description={t("catalogue.description")}
      />

      <InitiativeIntro initiative={initiative} />

      <section
        aria-label={t("common:navigation.products")}
        className="bg-white py-6 lg:py-10"
      >
        <Container>
          <div className="kai-catalogue-grid grid gap-4 lg:grid-cols-2">
            {initiativeProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                language={language}
                t={t}
              />
            ))}
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="product-complementarity-heading"
        className="
          border-t border-[var(--bmc-border)]
          bg-[var(--bmc-surface)] py-8
        "
      >
        <Container>
          <div className="border-l-2 border-[var(--bmc-blue)] pl-5">
            <h2
              id="product-complementarity-heading"
              className="text-xl font-medium tracking-tight text-[var(--bmc-dark)]"
            >
              {t("catalogue.independentTitle")}
            </h2>
            <p className="mt-2 max-w-[1000px] text-sm leading-6 text-[var(--bmc-muted)]">
              {t(`${initiative.translationKey}.independence`)}
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
