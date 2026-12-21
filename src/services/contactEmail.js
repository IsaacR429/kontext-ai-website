import {
  CONTACT_EMAIL,
  CONTACT_FIELDS,
  CONTACT_OPTIONS,
} from "../data/contact.js";

export function validateContact(values, optionId) {
  const option = CONTACT_OPTIONS.find(
    (item) => item.id === optionId
  );

  if (
    !option ||
    !values ||
    typeof values !== "object" ||
    Array.isArray(values) ||
    values.consent !== "on"
  ) {
    throw new Error("Invalid contact request");
  }

  const clean = {};

  for (const field of CONTACT_FIELDS) {

    const raw = values[field.id] === undefined
      ? ""
      : values[field.id];

    if (
      typeof raw !== "string" ||
      raw.length > field.max ||
      !raw.isWellFormed() ||
      Array.from(raw).some((character) => {
        const code = character.charCodeAt(0);
        return (
          code === 127 ||
          (code < 32 &&
            code !== 9 &&
            code !== 10 &&
            code !== 13)
        );
      }) ||
      (
        field.id !== "message" &&
        /[\r\n\t\u2028\u2029]/.test(raw)
      )
    ) {
      throw new Error("Invalid field: " + field.id);
    }

    const value = raw.trim();

    if (field.required && !value) {
      throw new Error("Missing field: " + field.id);
    }

    if (
      field.id === "email" &&
      !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(value)
    ) {
      throw new Error("Invalid email");
    }

    clean[field.id] = value;
  }

  return { option, clean };
}

export function buildContactDraft(values, optionId, t) {
  const { option, clean } = validateContact(values, optionId);
  const lines = [];

  for (const field of CONTACT_FIELDS) {

    const value = clean[field.id];

    if (value) {
      lines.push(t("fields." + field.id) + ": " + value);
    }
  }

  const engagement = t(`intents.${option.id}`);
  const subject = t("subject", { engagement });

  const body = [
    `${t("engagementLabel")}: ${engagement}`,
    "",
    ...lines,
  ].join("\r\n");

  return {
    subject,
    body,
    uri: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
