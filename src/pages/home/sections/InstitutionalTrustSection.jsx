import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";

const principles = [
  "ownership",
  "hosting",
  "security",
  "authority",
];

function TrustIcon({ id }) {
  const icons = {
    ownership: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.7 3.6 3 8 3" />
        <path d="M20 5v5" />
        <path d="M4 12v6c0 1.7 3.6 3 8 3" />
        <path d="m15 17 2 2 4-5" />
      </>
    ),
    hosting: (
      <>
        <rect x="3" y="3" width="18" height="7" rx="2" />
        <rect x="3" y="14" width="18" height="7" rx="2" />
        <path d="M7 6.5h.01M7 17.5h.01" />
        <path d="M11 6.5h6M11 17.5h6" />
      </>
    ),
    security: (
      <>
        <path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5Z" />
        <path d="m8.5 11.5 2.5 2.5 4.5-5" />
      </>
    ),
    authority: (
      <>
        <circle cx="9" cy="7" r="4" />
        <path d="M2 21v-2a7 7 0 0 1 11-5.7" />
        <path d="m15 17 2.5 2.5L22 14" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 shrink-0 text-[var(--kai-green)]"
    >
      {icons[id]}
    </svg>
  );
}

export default function InstitutionalTrustSection() {
  const { language } = useParams();
  const { t } = useTranslation("home", { lng: language });

  const prefix = "institutionalTrust";

  const sovereigntyPath =
    "/" + language +
    "/products/govknowledge#govknowledge-sovereignty";

  return (
    <section
      id="institutional-trust"
      aria-labelledby="institutional-trust-heading"
      className="border-b border-[var(--kai-border)] bg-white py-8 lg:py-10"
    >
      <Container>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-7 shrink-0 bg-[var(--kai-gold)]"
            />

            <h2
              id="institutional-trust-heading"
              className="text-xl font-semibold tracking-tight text-[var(--kai-ink)] lg:text-2xl"
            >
              {t(prefix + ".title")}
            </h2>
          </div>

          <Link
            to={sovereigntyPath}
            className="inline-flex min-h-11 items-center gap-3 self-start rounded-sm text-sm font-medium text-[var(--kai-action)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--kai-action)] md:self-auto"
          >
            <span>{t(prefix + ".action")}</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <ul
          className="mt-5 grid grid-cols-1 gap-y-6 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4"
        >
          {principles.map((id) => (
            <li
              key={id}
              className="min-w-0 border-[var(--kai-border)] sm:pr-6 sm:even:border-l sm:even:pl-6 lg:px-6 lg:first:pl-0 lg:last:pr-0 lg:[&:not(:first-child)]:border-l"
            >
              <div className="flex items-start gap-3">
                <TrustIcon id={id} />

                <div className="min-w-0">
                  <h3
                    className="text-base font-semibold leading-6 text-[var(--kai-ink)]"
                  >
                    {t(prefix + ".items." + id + ".title")}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-6 text-[var(--kai-muted)]"
                  >
                    {t(prefix + ".items." + id + ".description")}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
