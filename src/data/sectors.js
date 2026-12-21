export const SECTOR_CATALOGUE = Object.freeze([
  {
    id: "publicAdministration",
    number: "01",
    imageName: "public-administration.webp",
    expertiseIds: [
      "modernization",
      "data",
      "digitization",
      "automation",
      "resilience",
      "cybersecurity",
    ],
  },
  {
    id: "banking",
    number: "02",
    imageName: "banking.webp",
    expertiseIds: [
      "modernization",
      "data",
      "automation",
      "digitalFinance",
      "resilience",
      "cybersecurity",
    ],
  },
  {
    id: "insurance",
    number: "03",
    imageName: "insurance.webp",
    expertiseIds: [
      "data",
      "digitization",
      "automation",
      "resilience",
      "cybersecurity",
    ],
  },
  {
    id: "telecommunications",
    number: "04",
    imageName: "telecommunications.webp",
    expertiseIds: [
      "modernization",
      "data",
      "automation",
      "digitalFinance",
      "resilience",
      "cybersecurity",
    ],
  },
  {
    id: "enterprises",
    number: "05",
    imageName: "enterprises.webp",
    expertiseIds: [
      "modernization",
      "data",
      "automation",
      "resilience",
      "cybersecurity",
    ],
  },
].map((sector) => Object.freeze({
  ...sector,
  expertiseIds: Object.freeze(sector.expertiseIds),
  titleKey: `industries.${sector.id}.title`,
  descriptionKey: `industries.${sector.id}.description`,
})));

export function getSector(sectorId) {
  const sector = SECTOR_CATALOGUE.find(
    (entry) => entry.id === sectorId,
  );

  if (!sector) {
    throw new Error(`Unknown sector: ${sectorId}`);
  }

  return sector;
}


export function resolveSectorSelection(hash = "") {
  return SECTOR_CATALOGUE.find(
    (sector) => hash === `#sector-${sector.id}`,
  ) ?? SECTOR_CATALOGUE[0];
}
