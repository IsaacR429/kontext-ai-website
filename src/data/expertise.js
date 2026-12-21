export const EXPERTISE_CATALOGUE = Object.freeze([
  {
    id: "modernization",
    number: "01",
  },
  {
    id: "data",
    number: "02",
  },
  {
    id: "digitization",
    number: "03",
  },
  {
    id: "automation",
    number: "04",
  },
  {
    id: "digitalFinance",
    number: "05",
  },
  {
    id: "resilience",
    number: "06",
  },
  {
    id: "cybersecurity",
    number: "07",
  },
].map((capability) => Object.freeze({
  ...capability,
  titleKey: `capabilities.${capability.id}.title`,
  descriptionKey: `capabilities.${capability.id}.description`,
})));

export function getExpertise(capabilityId) {
  const capability = EXPERTISE_CATALOGUE.find(
    (entry) => entry.id === capabilityId,
  );

  if (!capability) {
    throw new Error(
      `Unknown expertise: ${capabilityId}`,
    );
  }

  return capability;
}


export function resolveExpertiseSelection(hash = "") {
  return EXPERTISE_CATALOGUE.find(
    (capability) => hash === `#expertise-${capability.id}`,
  ) ?? EXPERTISE_CATALOGUE[0];
}
