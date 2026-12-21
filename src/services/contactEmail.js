import {
  CONTACT_EMAIL,
  CONTACT_FIELDS,
  CONTACT_OPTIONS,
} from "../data/contact.js";

export function buildContactDraft(values, optionId, t) {
  const option = CONTACT_OPTIONS.find(
    (entry) => entry.id === optionId,
  );

  if (!option || values.consent !== "on") {
    throw new Error("Invalid contact request");
  }

  const lines = [];

  for (const field of CONTACT_FIELDS) {
    const value = String(values[field.id] ?? "").trim();

    if (
      (field.required && !value) ||
      value.length > field.max ||
      (field.id !== "message" && /[\r\n]/.test(value))
    ) {
      throw new Error(`Invalid field: ${field.id}`);
    }

    if (
      field.id === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      throw new Error("Invalid email");
    }

    if (value) {
      lines.push(`${t(`fields.${field.id}`)}: ${value}`);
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
