export const PRODUCT_CATALOGUE = Object.freeze([
  {
    id: "govknowledge",
    initiativeId: "kontextai",
    name: "GovKnowledge",
    slug: "govknowledge",
    featured: true,
    imageName: "govknowledge-dashboard.webp",
    logoName: "govknowledge-logo.png",
    expertiseIds: [
      "data",
      "digitization",
      "automation",
      "resilience",
    ],
    sectorIds: [
      "publicAdministration",
      "banking",
      "insurance",
      "enterprises",
    ],
    benefitIds: [
      "access",
      "sources",
      "security",
      "audit",
    ],
  },
  {
    id: "kontextai",
    initiativeId: "kontextai",
    name: "Capture Hub",
    slug: "kontextai",
    featured: false,
    commercialStatus: "proposed",
    imageName: "kontextai-capture-hub.webp",
    logoName: "kontextai-logo.png",
    expertiseIds: [
      "modernization",
      "data",
      "digitization",
      "automation",
      "resilience",
    ],
    sectorIds: [
      "publicAdministration",
      "banking",
      "insurance",
      "enterprises",
    ],
    benefitIds: [
      "capture",
      "structure",
      "quality",
      "integration",
    ],
  },
].map((product) => Object.freeze({
  ...product,
  expertiseIds: Object.freeze(product.expertiseIds),
  sectorIds: Object.freeze(product.sectorIds),
  benefitIds: Object.freeze(product.benefitIds),
  translationKey: product.id,
})));

export function getProduct(productId) {
  const product = PRODUCT_CATALOGUE.find(
    (entry) => entry.id === productId,
  );

  if (!product) {
    throw new Error(`Unknown product: ${productId}`);
  }

  return product;
}

export const GOVKNOWLEDGE_VISION_STAGES = Object.freeze([
  {
    id: "knowledge",
    number: "01",
    status: "foundation",
  },
  {
    id: "decision",
    number: "02",
    status: "planned",
  },
  {
    id: "operations",
    number: "03",
    status: "planned",
  },
  {
    id: "action",
    number: "04",
    status: "longTerm",
  },
].map((stage) => Object.freeze(stage)));
