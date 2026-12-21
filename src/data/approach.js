export const DELIVERY_PRINCIPLES = Object.freeze([
  {
    id: "internationalExpertise",
    number: "01",
  },
  {
    id: "localAdaptability",
    number: "02",
  },
  {
    id: "skillsTransfer",
    number: "03",
  },
  {
    id: "technologicalAutonomy",
    number: "04",
  },
].map((principle) => Object.freeze({
  ...principle,
  titleKey: `principles.${principle.id}.title`,
  descriptionKey: `principles.${principle.id}.description`,
})));

export function getDeliveryPrinciple(principleId) {
  const principle = DELIVERY_PRINCIPLES.find(
    (entry) => entry.id === principleId,
  );

  if (!principle) {
    throw new Error(
      `Unknown delivery principle: ${principleId}`,
    );
  }

  return principle;
}
export const DELIVERY_STAGES = Object.freeze([
  "listening",
  "assessment",
  "design",
  "validation",
  "implementation",
  "autonomy",
].map((id, index) => Object.freeze({
  id,
  number: String(index + 1).padStart(2, "0"),
  titleKey: `methodology.${id}.title`,
  descriptionKey: `methodology.${id}.description`,
  outcomeKey: `methodology.${id}.outcome`,
})));

export function getDeliveryStage(stageId) {
  const stage = DELIVERY_STAGES.find(
    (entry) => entry.id === stageId,
  );

  if (!stage) {
    throw new Error(`Unknown delivery stage: ${stageId}`);
  }

  return stage;
}
