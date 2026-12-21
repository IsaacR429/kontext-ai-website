import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../components/ui/Container.jsx";
import PageIntro from "../../components/ui/PageIntro.jsx";

import {
  CONTACT_EMAIL,
  CONTACT_OPTIONS,
  CONTACT_FIELDS,
  resolveContactOption,
  getContactQuery,
} from "../../data/contact.js";

import { buildContactDraft } from "../../services/contactEmail.js";

const inputClass = [
  "mt-2 block w-full rounded-[var(--bmc-radius-sm)]",
  "min-h-11 border border-[var(--bmc-border)] bg-white px-3 py-2.5",
  "text-base text-[var(--bmc-dark)]",
].join(" ");

export default function ContactPage() {
  const { language } = useParams();
  const { t } = useTranslation(["contact", "common"], { lng: language });
  const [params, setParams] = useSearchParams();

  const option = resolveContactOption(params);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState(false);

  const activeDraft =
    draft?.language === language && draft?.optionId === option.id
      ? draft
      : null;

  function changeOption(id) {
    const next = new URLSearchParams(params);
    next.delete("intent");
    next.delete("interest");

    for (const [key, value] of getContactQuery(id)) {
      next.set(key, value);
    }

    setDraft(null);
    setParams(next, { replace: true });
  }

  function prepareMessage(event) {
    event.preventDefault();
    setError(false);
    setDraft(null);

    try {
      const values = Object.fromEntries(
        new FormData(event.currentTarget),
      );

      const message = buildContactDraft(values, option.id, t);

      setDraft({ ...message, language, optionId: option.id });
    } catch {
      setError(true);
    }
  }

  return (
    <>
      <PageIntro
        compact
        eyebrow={t("common:navigation.contact")}
        title={t("title")}
        description={t("description")}
      />

      <section aria-labelledby="contact-form-heading" className="bg-[var(--bmc-surface)] py-7 lg:py-10">
        <Container>
          <div className="grid overflow-hidden rounded-[var(--bmc-radius-xl)] border border-[var(--bmc-border)] bg-white lg:grid-cols-[0.65fr_1.35fr]">
            <aside className="relative isolate overflow-hidden bg-[var(--bmc-navy)] p-5 text-white sm:p-7 lg:p-8">
              <div aria-hidden="true" className="regional-pattern" />
              <div className="relative z-10">
              <span aria-hidden="true" className="mb-4 block h-0.5 w-9 bg-[var(--bmc-africa-gold)]" />

              <h2 className="text-[clamp(1.5rem,2.5vw,2.1rem)] font-medium leading-tight tracking-tight">
                {t("directTitle")}
              </h2>

              <p className="mt-3 text-sm leading-7 text-white/80">
                {t("directDescription")}
              </p>

              {!CONTACT_EMAIL.endsWith(".invalid") && (
<a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-5 inline-flex min-h-11 items-center break-all text-sm font-medium text-[var(--bmc-blue-light)] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
)}

              <div className="mt-6 border-t border-white/20 pt-5">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="mb-3 h-6 w-6 text-[var(--bmc-africa-sand)]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>

                <p className="text-sm leading-6 text-white/80">
                  {t("privacyNotice")}
                </p>
              </div>
              </div>
            </aside>

            <div className="min-w-0 p-5 sm:p-7 lg:p-8">
              <h2 id="contact-form-heading" className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-tight text-[var(--bmc-dark)]">
                {t("formTitle")}
              </h2>

              <p className="mt-3 text-sm text-[var(--bmc-muted)]">
                {t("requiredNote")}
              </p>

              <form
                method="post"
                className="mt-5 space-y-4"
                onSubmit={prepareMessage}
                onChange={() => {
                  setDraft(null);
                  setError(false);
                }}
              >
                <label className="block text-sm font-semibold">
                  {t("engagementLabel")}

                  <select
                    name="engagement"
                    className={inputClass}
                    value={option.id}
                    onChange={(event) => changeOption(event.target.value)}
                  >
                    {CONTACT_OPTIONS.map((entry) => (
                      <option key={entry.id} value={entry.id}>
                        {t(`intents.${entry.id}`)}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  {CONTACT_FIELDS.filter(
                    (field) => field.id !== "message",
                  ).map((field) => (
                    <label key={field.id} className="block text-sm font-semibold">
                      {t(`fields.${field.id}`)}
                      {field.required && " *"}

                      <input
                        className={inputClass}
                        name={field.id}
                        type={field.type ?? "text"}
                        autoComplete={field.autoComplete}
                        required={field.required}
                        maxLength={field.max}
                      />
                    </label>
                  ))}
                </div>

                <label className="block text-sm font-semibold">
                  {t(`prompts.${option.id}`)} *

                  <textarea
                    className={inputClass}
                    name="message"
                    rows={4}
                    maxLength={CONTACT_FIELDS.find(
                      (field) => field.id === "message",
                    ).max}
                    required
                  />
                </label>

                <label className="flex items-start gap-3 text-sm leading-6 text-[var(--bmc-muted)]">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 h-5 w-5 shrink-0"
                  />
                  <span>{t("consent")}</span>
                </label>

                {error && (
                  <p role="alert" className="text-sm text-red-700">
                    {t("invalid")}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-12 w-full rounded-[var(--bmc-radius-md)] bg-[var(--bmc-action)] px-5 py-3 text-sm font-semibold sm:w-auto text-white hover:bg-[var(--bmc-navy)]"
                >
                  {t("prepare")}
                </button>
              </form>

              {activeDraft && (
                <div className="mt-5 rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] border-l-2 border-l-[var(--bmc-africa-gold)] bg-[var(--bmc-surface)] p-5">
                  <p role="status" className="text-sm leading-7 text-[var(--bmc-text)]">
                    {t("draftNotice")}
                  </p>

                  {!CONTACT_EMAIL.endsWith(".invalid") && (
<a
                    href={activeDraft.uri}
                    className="mt-4 inline-flex min-h-12 items-center rounded-[var(--bmc-radius-md)] bg-[var(--bmc-action)] px-5 py-3 text-sm font-semibold text-white"
                  >
                    {t("openEmail")}
                  </a>
)}

                  <p className="mt-5 text-sm leading-7 text-[var(--bmc-muted)]">
                    {t("copyHint")}
                  </p>

                  <p className="mt-3 break-words text-sm font-semibold">
                    {activeDraft.subject}
                  </p>

                  <textarea
                    aria-label={t("fields.message")}
                    className={inputClass}
                    readOnly
                    rows={8}
                    value={activeDraft.body}
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
