import { getProduct } from "./products.js";

function defineSections(entries) {
  return Object.freeze(
    entries.map(([label, anchor]) =>
      Object.freeze({
        labelKey: `pageNavigation.${label}`,
        anchor,
      }),
    ),
  );
}

const PRODUCT_SECTIONS = Object.freeze({
  govknowledge: defineSections([
    ["overview", "product-page-heading"],
    ["benefits", "product-benefits-heading"],
    ["preview", "govknowledge-demonstration"],
    ["useCases", "govknowledge-use-cases-heading"],
    ["governance", "govknowledge-governance"],
    ["evaluation", "govknowledge-measurement"],
    ["vision", "govknowledge-vision"],
    ["contact", "govknowledge-contact-heading"],
  ]),
  kontextai: defineSections([
    ["overview", "product-page-heading"],
    ["benefits", "product-benefits-heading"],
    ["preview", "kontextai-project-preview"],
    ["applications", "kontextai-scenarios"],
    ["preparation", "kontextai-preparation"],
    ["complementarity", "kontextai-complementarity"],
    ["contact", "kontextai-contact-heading"],
  ]),
});

export function getProductSections(productId) {
  const product = getProduct(productId);
  return PRODUCT_SECTIONS[product.id] ?? Object.freeze([]);
}
