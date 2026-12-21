import {
  EXPERTISE_CATALOGUE,
} from "./expertise.js";

export const STRATEGIC_PILLARS = Object.freeze([
  {
    id: "modernization",
    number: "01",
    expertiseIds: [
      "modernization",
      "data",
      "digitization",
    ],
    principleIds: [
      "internationalExpertise",
      "technologicalAutonomy",
    ],
  },
  {
    id: "governedIntelligence",
    number: "02",
    expertiseIds: [
      "data",
      "digitization",
      "automation",
      "resilience",
      "cybersecurity",
    ],
    principleIds: [
      "localAdaptability",
      "technologicalAutonomy",
    ],
  },
  {
    id: "operationalResilience",
    number: "03",
    expertiseIds: [
      "modernization",
      "digitalFinance",
      "resilience",
      "cybersecurity",
    ],
    principleIds: [
      "internationalExpertise",
      "localAdaptability",
    ],
  },
  {
    id: "localAutonomy",
    number: "04",
    expertiseIds: EXPERTISE_CATALOGUE.map(
      (capability) => capability.id,
    ),
    principleIds: [
      "localAdaptability",
      "skillsTransfer",
      "technologicalAutonomy",
    ],
  },
].map((pillar) => Object.freeze({
  ...pillar,
  expertiseIds: Object.freeze(pillar.expertiseIds),
  principleIds: Object.freeze(pillar.principleIds),
  titleKey: `strategy.pillars.${pillar.id}.title`,
  descriptionKey:
    `strategy.pillars.${pillar.id}.description`,
})));

export function getStrategicPillar(pillarId) {
  const pillar = STRATEGIC_PILLARS.find(
    (entry) => entry.id === pillarId,
  );

  if (!pillar) {
    throw new Error(`Unknown strategic pillar: ${pillarId}`);
  }

  return pillar;
}

export function getPillarsForExpertise(expertiseId) {
  return STRATEGIC_PILLARS.filter(
    (pillar) => pillar.expertiseIds.includes(expertiseId),
  );
}
