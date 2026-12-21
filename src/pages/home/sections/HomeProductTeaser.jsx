import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import ActionLink from "../../../components/ui/ActionLink.jsx";
import ProductBrand from "../../../components/media/ProductBrand.jsx";
import ProductVideoBand, { ProductConcept } from "../../../components/media/ProductVideoBand.jsx";

import {
  getProductPath,
  getProductContactTarget,
} from "../../../data/productNavigation.js";


const highlightIds = Object.freeze([
  "first",
  "second",
  "third",
]);

export default function HomeProductTeaser({
  product,
  visualStepIds,
}) {
  const { language } = useParams();

  const { t } = useTranslation(
    ["products", "common"],
    { lng: language },
  );

  const prefix = product.translationKey;
  const homePrefix = `homepage.${product.id}`;

  return (
    <div className="kai-product-content flex h-full min-w-0 flex-col">
      <span className="section-eyebrow">
        {t(`${prefix}.eyebrow`)}
      </span>

      <h2
        id={`${product.id}-heading`}
        className="mt-2 flex min-h-[72px] max-w-full items-center text-2xl font-medium leading-tight tracking-tight text-[var(--bmc-dark)] [&_img]:max-w-[240px] [&_img]:max-h-[64px] [&_img]:object-contain"
      >
        <ProductBrand product={product} />
      </h2>

      <p className="mt-2 text-xl font-medium leading-snug tracking-tight text-[var(--bmc-dark)] lg:text-2xl">
        {t(`${homePrefix}.headline`)}
      </p>

      <p className="mt-3 text-sm leading-6 text-[var(--bmc-muted)]">
        {t(`${homePrefix}.description`)}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {highlightIds.map((id) => (
          <li
            key={id}
            className="rounded-md border border-[var(--bmc-border)] bg-[var(--bmc-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--bmc-dark)]"
          >
            {t(`${homePrefix}.highlights.${id}`)}
          </li>
        ))}
      </ul>


      <div
        className="
          kai-product-example mt-4 rounded-r-lg
          border-l-2 border-[var(--kai-gold)]
          bg-[var(--kai-surface)]
          px-4 py-3.5
        "
      >
        <p
          className="
            text-[0.6875rem]
            font-bold uppercase
            tracking-[0.13em]
            text-[var(--kai-green)]
          "
        >
          {t(
            "homepageMedia.examples." +
            product.id +
            ".label"
          )}
        </p>

        <p
          className="
            mt-1.5 text-sm
            font-medium leading-6
            text-[var(--kai-ink)]
          "
        >
          {t(
            "homepageMedia.examples." +
            product.id +
            ".text"
          )}
        </p>
      </div>

      {product.commercialStatus === "proposed" && (
        <p className="mt-3 border-l-2 border-[var(--bmc-africa-gold)] pl-3 text-xs leading-5 text-[var(--bmc-muted)]">
          {t(`${prefix}.status`)}
        </p>
      )}

      <div className="kai-product-actions mt-auto pt-4">
        <ProductVideoBand
          product={product}
          t={t}
        >
          <ProductConcept
            visualPrefix={"homepageMedia.concepts." + product.id}
            product={product}
            visualStepIds={visualStepIds}
            t={t}
          />
        </ProductVideoBand>

        <div className="mt-3 grid gap-2">
          <ActionLink
            to={getProductPath(language, product.id)}
            className="w-full justify-center text-center"
          >
            {t("catalogue.details", {
              product: product.name,
            })}
          </ActionLink>

          <ActionLink
            to={getProductContactTarget(language, product.id)}
            variant="secondary"
            className="w-full justify-center text-center"
          >
            {product.id === "govknowledge"
              ? t("common:actions.requestDemo")
              : t(`${prefix}.cta`)}
          </ActionLink>
        </div>
      </div>
    </div>
  );
}
