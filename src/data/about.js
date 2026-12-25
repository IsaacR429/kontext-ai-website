export const CORPORATE_VALUES = Object.freeze([
  "integrity",
  "reliability",
  "equality",
  "adaptability",
].map((id, index) => Object.freeze({
  id,
  number: String(index + 1).padStart(2, "0"),
  titleKey: `values.items.${id}.title`,
  descriptionKey: `values.items.${id}.description`,
})));

function createTeamProfile(profile) {
  return Object.freeze({
    id: profile.id,
    name: profile.name,
    imageName: profile.id + ".webp",
    published: true,
    fr: Object.freeze(profile.fr),
    en: Object.freeze(profile.en),
  });
}

export const TEAM_MEMBERS = Object.freeze(
[
  {
    "id": "member-01",
    "name": "Isaac R.",
    "fr": {
      "role": "Stratégie d'entreprise, développement de produits, financement et opérations commerciales",
      "experience": "Ingénieur en intelligence artificielle et en apprentissage automatique, titulaire d'un master en analyse de données et en économie de l'Université de Fribourg, en Suisse.",
      "expertise": "Intelligence artificielle appliquée, ingénierie des données, gouvernance de l'information, développement de produits et stratégie commerciale."
    },
    "en": {
      "role": "Corporate Strategy, Product Development, Financing & Commercial Operations",
      "experience": "AI and machine learning engineer holding a Master's degree in Data Analytics and Economics from the University of Fribourg, Switzerland.",
      "expertise": "Applied artificial intelligence, data engineering, information governance, product development and commercial strategy."
    }
  },
  {
    "id": "member-02",
    "name": "Gemael T.",
    "fr": {
      "role": "Développement des marchés, relations institutionnelles et acquisition de clients",
      "experience": "Développement commercial et relations avec les acteurs publics et privés, avec une attention particulière aux besoins du marché ouest-africain.",
      "expertise": "Identification des opportunités commerciales, relations institutionnelles, acquisition de clients et développement de partenariats."
    },
    "en": {
      "role": "Market Development, Institutional Relations & Customer Acquisition",
      "experience": "Market development and engagement with public and private sector stakeholders, with a particular focus on West African market needs.",
      "expertise": "Commercial opportunity identification, institutional relationships, customer acquisition and partnership development."
    }
  },
  {
    "id": "member-03",
    "name": "Shailendra M.",
    "fr": {
      "role": "Architecture technologique et pilotage de projets",
      "experience": "Plus de 23 ans d'expérience dans les logiciels d'entreprise, la modernisation bancaire, les marchés financiers et la conformité réglementaire.",
      "expertise": "Architecture des solutions, intelligence artificielle, plateformes de données, gouvernance et pilotage de projets technologiques complexes."
    },
    "en": {
      "role": "Technology Architecture & Project Delivery",
      "experience": "23+ years of professional experience across enterprise software, banking modernization, capital markets and regulatory compliance.",
      "expertise": "Solution architecture, artificial intelligence, data platforms, governance and complex technology project delivery."
    }
  },
  {
    "id": "member-04",
    "name": "Kaushal R.",
    "fr": {
      "role": "Ingénierie des plateformes et résilience opérationnelle",
      "experience": "Plus de 19 ans d'expérience en stratégie technologique et en ingénierie des plateformes dans les secteurs bancaire, des télécommunications et de l'énergie.",
      "expertise": "Plateformes cloud, automatisation, intelligence artificielle responsable, optimisation des coûts technologiques et résilience des systèmes critiques."
    },
    "en": {
      "role": "Platform Engineering & Operational Resilience",
      "experience": "19+ years of experience in technology strategy and platform engineering across banking, telecommunications and energy.",
      "expertise": "Cloud platforms, enterprise automation, responsible AI, technology cost optimization and critical systems resilience."
    }
  }
]
  .map(createTeamProfile)
);

export function isTeamProfilePublished(member) {
  const hasText = (value) =>
    typeof value === "string" && value.trim().length > 0;

  return (
    member.published === true &&
    hasText(member.name) &&
    ["fr", "en"].every((language) =>
      ["role", "experience", "expertise"].every((field) =>
        hasText(member[language]?.[field])
      )
    )
  );
}
