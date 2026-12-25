import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";
import { getPagePath } from "../../../data/navigation.js";

const stages = [
  "structure",
  "understand",
  "optimize",
  "anticipate",
];

export default function TransformationSection() {
  const { language } = useParams();

  const { t } = useTranslation("home", {
    lng: language,
  });

  const prefix = "transformation";

  return (
    <section
      id="transformation"
      aria-labelledby="transformation-heading"
      className="
        scroll-mt-28 border-y border-[var(--kai-border)]
        bg-[var(--kai-surface)]
        py-10 lg:py-14
      "
    >
      <Container>
        <span className="section-eyebrow">
          {t(prefix + ".eyebrow")}
        </span>

        <h2
          id="transformation-heading"
          className="
            mt-4 text-[2rem] font-semibold
            leading-[1.12] tracking-[-0.045em]
            text-[var(--kai-ink)]
            sm:text-[2.5rem] xl:text-[3rem]
          "
        >
          {t(prefix + ".title")}
        </h2>

        <p
          className="
            mt-3 max-w-4xl text-base leading-7
            text-[var(--kai-muted)] sm:text-lg
          "
        >
          {t(prefix + ".description")}
        </p>

        <ol
          className="
            mt-8 grid grid-cols-1
            lg:mt-10 lg:grid-cols-4
          "
        >
          {stages.map((id, index) => {
            const key = prefix + ".stages." + id;
            const last = index === stages.length - 1;

            return (
              <li
                key={id}
                className="
                  relative flex min-w-0 gap-5
                  pb-8 last:pb-0
                  lg:flex-col lg:gap-4 lg:pb-0
                "
              >
                {!last && (
                  <span
                    aria-hidden="true"
                    className="
                      absolute top-11 bottom-0 left-[1.375rem]
                      w-px bg-[var(--kai-sand)]
                      lg:top-[1.375rem] lg:right-0
                      lg:bottom-auto lg:left-11
                      lg:h-px lg:w-auto
                    "
                  />
                )}

                <span
                  aria-hidden="true"
                  className="
                    relative z-10 flex h-11 w-11 shrink-0
                    items-center justify-center rounded-full
                    bg-[var(--kai-forest)]
                    text-sm font-semibold
                    text-[var(--kai-light)]
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div
                  className="
                    flex min-w-0 flex-1 flex-col
                    lg:pr-7 xl:pr-10
                  "
                >
                  <h3
                    className="
                      text-2xl font-semibold
                      tracking-[-0.035em]
                      text-[var(--kai-ink)]
                      xl:text-[1.75rem]
                    "
                  >
                    {t(key + ".title")}
                  </h3>

                  <p
                    className="
                      mt-3 text-base font-semibold
                      leading-6 text-[var(--kai-action)]
                    "
                  >
                    {t(key + ".headline")}
                  </p>

                  <p
                    className="
                      mt-2 text-sm leading-6
                      text-[var(--kai-muted)]
                    "
                  >
                    {t(key + ".description")}
                  </p>

                  <div className="mt-auto pt-5">
                    <div
                      className="
                        border-l-2 border-[var(--kai-gold)]
                        pl-3
                      "
                    >
                      <p
                        className="
                          text-[0.6875rem] font-bold uppercase
                          tracking-[0.12em]
                          text-[var(--kai-brown)]
                        "
                      >
                        {t(prefix + ".exampleLabel")}
                      </p>

                      <p
                        className="
                          mt-1 text-sm leading-6
                          text-[var(--kai-text)]
                        "
                      >
                        {t(key + ".example")}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div
          className="
            mt-8 flex flex-col gap-5
            border-t border-[var(--kai-border)]
            pt-6 md:flex-row md:items-center
            md:justify-between lg:mt-10
          "
        >
          <p
            className="
              max-w-3xl text-sm font-medium
              leading-6 text-[var(--kai-muted)]
              sm:text-base
            "
          >
            {t(prefix + ".note")}
          </p>

          <div className="shrink-0">
            <ActionLink to={getPagePath(language, "approach")}>
              {t(prefix + ".action")}
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
