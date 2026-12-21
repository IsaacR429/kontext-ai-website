import { getProduct } from "./products.js";

import {
  getPagePath,
  getSitePage,
} from "./navigation.js";

const PRODUCT_CONTACT_INTENTS = Object.freeze({
  govknowledge: "demo",
  kontextai: "assessment",
});

export function getProductRoutePath(productId) {
  const product = getProduct(productId);

  return `${getSitePage("products").path}/${product.slug}`;
}

export function getProductPath(language, productId) {
  return `${getPagePath(language, "home")}${getProductRoutePath(productId)}`;
}

export function getProductContactTarget(language, productId) {
  const product = getProduct(productId);

  if (!Object.hasOwn(PRODUCT_CONTACT_INTENTS, product.id)) {
    throw new Error(`Missing contact intent: ${product.id}`);
  }

  const search = new URLSearchParams({
    interest: product.id,
    intent: PRODUCT_CONTACT_INTENTS[product.id],
  });

  return {
    pathname: getPagePath(language, "contact"),
    search: `?${search.toString()}`,
  };
}