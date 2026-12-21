import {
  PRODUCT_CATALOGUE,
  getProduct,
} from "./products.js";

export const INITIATIVE_CATALOGUE = Object.freeze([
  Object.freeze({
    id: "kontextai",
    name: "KONTEXT AI",
    translationKey: "initiatives.kontextai",
    logoPath: "initiatives/kontextai-logo.webp",
  }),
]);

export function getInitiative(initiativeId) {
  const initiative = INITIATIVE_CATALOGUE.find(
    (entry) => entry.id === initiativeId,
  );

  if (!initiative) {
    throw new Error(`Unknown initiative: ${initiativeId}`);
  }

  return initiative;
}

export function getInitiativeProducts(initiativeId) {
  const initiative = getInitiative(initiativeId);

  return Object.freeze(
    PRODUCT_CATALOGUE.filter(
      (product) => product.initiativeId === initiative.id,
    ),
  );
}

export function getProductInitiative(productId) {
  const product = getProduct(productId);

  return getInitiative(product.initiativeId);
}
