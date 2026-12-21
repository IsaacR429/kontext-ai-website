const capabilities = Object.freeze([
  "understand",
  "find",
  "analyze",
  "efficiency",
  "memory",
  "governance"
]);

const icons = {
  understand: (
    <>
      <path d="M6 3h8l5 5v13H6z" />
      <path d="M14 3v5h5M9 12h7M9 16h5" />
    </>
  ),

  find: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 6 6" />
    </>
  ),

  analyze: (
    <>
      <path d="M4 20V4M4 20h17" />
      <path d="M8 16v-5M13 16V6M18 16V9" />
    </>
  ),

  efficiency: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 2" />
    </>
  ),

  memory: (
    <>
      <path d="M3 5c3-2 6-2 9 0v15c-3-2-6-2-9 0z" />
      <path d="M21 5c-3-2-6-2-9 0v15c3-2 6-2 9 0z" />
    </>
  ),

  governance: (
    <>
      <path d="M12 3 4 6v6c0 5 5 8 8 10 3-2 8-5 8-10V6z" />
      <path d="m8 12 3 3 5-6" />
    </>
  )
};

export default function GovKnowledgeIntelligence({ t }) {
  const prefix = "govknowledgeIntelligence";

  return (
    <section
      id="govknowledge-intelligence"
      aria-labelledby="govknowledge-intelligence-heading"
      className="
        mt-10 scroll-mt-28
        rounded-2xl
        border border-[var(--kai-border)]
        bg-[var(--kai-ivory)]
        px-5 py-7
        sm:px-7 lg:mt-12 lg:p-9
      "
    >
      <div className="max-w-4xl">
        <span className="section-eyebrow">
          {t(prefix + ".eyebrow")}
        </span>

        <h2
          id="govknowledge-intelligence-heading"
          className="
            text-balance
            text-[clamp(1.8rem,3vw,2.6rem)]
            font-medium leading-[1.15]
            tracking-[-0.04em]
            text-[var(--kai-ink)]
          "
        >
          {t(prefix + ".title")}
        </h2>

        <p
          className="
            mt-3 max-w-3xl
            text-base leading-7
            text-[var(--kai-muted)]
          "
        >
          {t(prefix + ".intro")}
        </p>

        <p
          className="
            mt-4 border-l-2
            border-[var(--kai-gold)]
            pl-4 text-sm leading-6
            text-[var(--kai-muted)]
          "
        >
          {t(prefix + ".availability")}
        </p>
      </div>

      <div
        className="
          mt-7 grid gap-3
          sm:grid-cols-2 lg:grid-cols-3
        "
      >
        {capabilities.map((id) => (
          <article
            key={id}
            className="
              min-w-0 rounded-xl
              border border-[var(--kai-border)]
              bg-white p-5
            "
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--kai-green)]"
            >
              {icons[id]}
            </svg>

            <h3
              className="
                mt-4 text-lg font-semibold
                leading-snug tracking-tight
                text-[var(--kai-ink)]
              "
            >
              {t(prefix + ".items." + id + ".title")}
            </h3>

            <p
              className="
                mt-2 text-sm leading-6
                text-[var(--kai-muted)]
              "
            >
              {t(prefix + ".items." + id + ".description")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
