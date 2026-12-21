import { PRODUCT_CATALOGUE } from "./products.js";
import { getProductContactTarget } from "./productNavigation.js";

export const CONTACT_EMAIL = "contact@kontext-ai.invalid";

export const CONTACT_OPTIONS = Object.freeze([
  { id: "general", intent: "", interest: "" },
  { id: "listening", intent: "listening", interest: "" },
  ...PRODUCT_CATALOGUE.map((product) => {
    const query = new URLSearchParams(
      getProductContactTarget("fr", product.id).search,
    );

    return {
      id: product.id,
      intent: query.get("intent"),
      interest: query.get("interest"),
    };
  }),
].map((option) => Object.freeze(option)));

export function resolveContactOption(search = "") {
  const params = new URLSearchParams(search);

  if (
    params.getAll("intent").length > 1 ||
    params.getAll("interest").length > 1
  ) {
    return CONTACT_OPTIONS[0];
  }

  const intent = params.get("intent") ?? "";
  const interest = params.get("interest") ?? "";

  return CONTACT_OPTIONS.find(
    (option) =>
      option.intent === intent &&
      option.interest === interest,
  ) ?? CONTACT_OPTIONS[0];
}

export function getContactQuery(optionId) {
  const option = CONTACT_OPTIONS.find(
    (entry) => entry.id === optionId,
  );

  if (!option) {
    throw new Error("Unknown contact option");
  }

  const params = new URLSearchParams();

  if (option.interest) params.set("interest", option.interest);
  if (option.intent) params.set("intent", option.intent);

  return params;
}

export const CONTACT_FIELDS = Object.freeze([
  { id: "firstName", autoComplete: "given-name", max: 80, required: true },
  { id: "lastName", autoComplete: "family-name", max: 80, required: true },
  { id: "organization", autoComplete: "organization", max: 160, required: true },
  { id: "role", autoComplete: "organization-title", max: 120 },
  { id: "email", type: "email", autoComplete: "email", max: 254, required: true },
  { id: "country", autoComplete: "country-name", max: 80, required: true },
  { id: "phone", type: "tel", autoComplete: "tel", max: 40 },
  { id: "message", max: 1000, required: true },
].map((field) => Object.freeze(field)));
