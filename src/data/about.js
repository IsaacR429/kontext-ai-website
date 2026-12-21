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

function createTeamProfile(id) {
  return Object.freeze({
    id,
    name: "",
    imageName: id + ".webp",
    published: false,

    fr: Object.freeze({
      role: "",
      experience: "",
      expertise: "",
    }),

    en: Object.freeze({
      role: "",
      experience: "",
      expertise: "",
    }),
  });
}

export const TEAM_MEMBERS = Object.freeze([
  createTeamProfile("member-01"),
  createTeamProfile("member-02"),
  createTeamProfile("member-03"),
  createTeamProfile("member-04"),
]);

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
