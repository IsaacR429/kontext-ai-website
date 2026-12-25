import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";

import {
  priorities,
  sources
} from "../../../data/regionalPriorities.js";

import { getPagePath } from "../../../data/navigation.js";
import {
  getProductPath
} from "../../../data/productNavigation.js";

const priorityIcons = {
  services: (
    <>
      <path d="M3 9h18L12 3 3 9Z" />
      <path d="M5 11v7M10 11v7M15 11v7M19 11v7" />
      <path d="M3 21h18" />
    </>
  ),

  procurement: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M8 10h8M8 14h4" />
      <path d="m12 17 2 2 4-5" />
    </>
  ),

  paper: (
    <>
      <path d="M6 3h8l5 5v13H6z" />
      <path d="M14 3v5h5M9 12h7M9 16h5" />
    </>
  ),

  control: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v7c0 1.7 3.6 3 8 3" />
      <path d="M20 5v5M4 12v6c0 1.7 3.6 3 8 3" />
      <rect x="14" y="15" width="8" height="6" rx="1" />
      <path d="M16 15v-2a2 2 0 0 1 4 0v2" />
    </>
  ),

  ai: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3" />
      <path d="M2 9h3M2 15h3M19 9h3M19 15h3" />
    </>
  ),

  payments: (
    <>
      <path d="M3 7h17l-4-4M21 17H4l4 4" />
      <path d="M20 7l-4 4M4 17l4-4" />
    </>
  ),

  invoice: (
    <>
      <path d="M5 3h14v18l-3-2-4 2-4-2-3 2z" />
      <path d="M8 7h8M8 11h5M8 15h3" />
      <path d="m13 15 2 2 3-4" />
    </>
  ),

  recovery: (
    <>
      <path d="M12 3 4 6v6c0 5 5 8 8 10 3-2 8-5 8-10V6z" />
      <path d="m8 12 3 3 5-6" />
    </>
  )
};

function PriorityIcon({ id }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {priorityIcons[id]}
    </svg>
  );
}

function PriorityContent({ priority, language, t }) {
  const prefix = "priorities.items." + priority.id;

  const destination =
    priority.kind === "product"
      ? getProductPath(language, priority.target)
      : {
          pathname: getPagePath(language, "expertise"),
          hash: "#expertise-" + priority.target
        };

  return (
    <div className="flex h-full flex-col">
      <div>
        <div
          aria-hidden="true"
          className="mb-4 h-0.5 w-10 bg-[var(--kai-gold)]"
        />

        <h3
          className="
            text-2xl font-semibold leading-tight
            tracking-[-0.035em]
            text-[var(--kai-ink)]
            sm:text-[1.75rem]
            xl:text-[2rem]
          "
        >
          {t(prefix + ".title")}
        </h3>

        <p
          className="
            mt-3 text-sm leading-6
            text-[var(--kai-muted)]
          "
        >
          {t(prefix + ".context")}
        </p>

        {priority.source && (
          <a
            href={sources[priority.source]}
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-1 inline-flex items-center gap-1.5
              text-xs font-medium
              text-[var(--kai-green)]
              underline decoration-current/30
              underline-offset-4
              hover:decoration-current
              focus-visible:outline-2
              focus-visible:outline-offset-4
            "
          >
            {t("priorities." + priority.source)}
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      <div
        className="
          mt-5 border-t border-[var(--kai-border)]
          pt-4
        "
      >
        <h4
          className="
            text-xs font-bold uppercase
            tracking-[0.13em]
            text-[var(--kai-muted)]
          "
        >
          {t("priorities.challenge")}
        </h4>

        <p
          className="
            mt-1.5 text-[0.9375rem] leading-6
            text-[var(--kai-text)]
          "
        >
          {t(prefix + ".challenge")}
        </p>
      </div>

      <div className="mt-4">
        <h4
          className="
            text-xs font-bold uppercase
            tracking-[0.13em]
            text-[var(--kai-green)]
          "
        >
          {t("priorities.response")}
        </h4>

        <p
          className="
            mt-1.5 text-[0.9375rem]
            font-medium leading-6
            text-[var(--kai-ink)]
          "
        >
          {t(prefix + ".response")}
        </p>
      </div>

      <div
        className="
          mt-4 border-l-2 border-[var(--kai-gold)]
          bg-[var(--kai-surface)]
          px-4 py-3
        "
      >
        <h4
          className="
            text-[0.6875rem] font-bold uppercase
            tracking-[0.13em]
            text-[var(--kai-brown)]
          "
        >
          {t("priorities.first")}
        </h4>

        <p
          className="
            mt-1 text-sm leading-6
            text-[var(--kai-muted)]
          "
        >
          {t(prefix + ".first")}
        </p>
      </div>

      <div className="mt-auto pt-5">
        <ActionLink to={destination}>
          {t(prefix + ".action")}
        </ActionLink>
      </div>
    </div>
  );
}

export default function RegionalPriorities() {
  const { language } = useParams();

  const { t } = useTranslation("home", {
    lng: language
  });

  const [selectedId, setSelectedId] = useState(
    priorities[0].id
  );

  return (
    <section
      id="priorities"
      aria-labelledby="regional-priorities-heading"
      className="
        scroll-mt-28
        bg-[var(--kai-ivory)]
        py-8 sm:py-10
      "
    >
      <Container>
        <span className="section-eyebrow">
          {t("priorities.eyebrow")}
        </span>

        <h2
          id="regional-priorities-heading"
          className="
            mt-4 text-[2rem]
            font-semibold leading-[1.12]
            tracking-[-0.045em]
            text-[var(--kai-ink)]
            sm:text-[2.5rem]
            xl:text-[3rem]
          "
        >
          {t("priorities.title")}
        </h2>

        <p
          className="
            mt-3 max-w-4xl
            text-base leading-7
            text-[var(--kai-muted)]
            sm:text-lg
          "
        >
          {t("priorities.intro")}
        </p>

        <div
          style={{ "--priority-count": priorities.length }}
          className="
            mt-7 grid items-start gap-2
            lg:grid-cols-[0.85fr_1.4fr]
            lg:grid-rows-[repeat(var(--priority-count),max-content)]
            lg:gap-x-7 lg:gap-y-2.5
          "
        >
          {priorities.map((priority) => {
            const active = priority.id === selectedId;

            const buttonId =
              "priority-button-" + priority.id;

            const panelId =
              "priority-panel-" + priority.id;

            return (
              <div
                key={priority.id}
                className="min-w-0 lg:contents"
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={active}
                  aria-controls={panelId}
                  aria-disabled={active}
                  onClick={(event) => {
                    if (active) return;

                    const button = event.currentTarget;

                    setSelectedId(priority.id);

                    if (
                      window.matchMedia("(max-width: 1023px)").matches
                    ) {
                      window.requestAnimationFrame(() => {
                        button.scrollIntoView({
                          block: "start",
                          behavior: "instant"
                        });
                      });
                    }
                  }}
                  className={[
                    "group flex w-full min-w-0",
                    "scroll-mt-28 items-center gap-3 lg:py-3",
                    "rounded-xl border px-4 py-4",
                    "text-left text-sm font-semibold",
                    "leading-snug sm:text-base",
                    "lg:col-start-1 lg:min-h-[4rem]",
                    "lg:self-start lg:px-5",
                    "transition-colors duration-200",
                    "motion-reduce:transition-none",
                    "focus-visible:outline-2",
                    "focus-visible:outline-offset-4",
                    "focus-visible:outline-[var(--kai-green)]",
                    active
                      ? "border-[var(--kai-forest)] bg-[var(--kai-forest)] text-white shadow-[inset_3px_0_0_#bc7920]"
                      : "cursor-pointer border-[var(--kai-border)] bg-white text-[var(--kai-ink)] hover:border-[var(--kai-green)] hover:bg-[var(--kai-surface)]"
                  ].join(" ")}
                >
                  <span
                    className={
                      active
                        ? "shrink-0 text-[#ffda91]"
                        : "shrink-0 text-[var(--kai-green)]"
                    }
                  >
                    <PriorityIcon id={priority.id} />
                  </span>

                  <span className="min-w-0 flex-1">
                    {t(
                      "priorities.items." +
                      priority.id +
                      ".label"
                    )}
                  </span>

                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={[
                      "shrink-0 transition-transform",
                      "motion-reduce:transition-none",
                      active
                        ? "rotate-90 text-[#ffda91] lg:rotate-0"
                        : "text-[var(--kai-green)]"
                    ].join(" ")}
                  >
                    <path d="m9 5 7 7-7 7" />
                  </svg>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!active}
                  className="
                    mt-2 min-w-0
                    rounded-2xl
                    border border-[var(--kai-border)]
                    bg-white p-5
                    sm:p-6
                    lg:col-start-2
                    lg:row-span-full
                    lg:mt-0 lg:self-stretch
                    xl:p-7
                  "
                >
                  {active && (
                    <PriorityContent
                      priority={priority}
                      language={language}
                      t={t}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
