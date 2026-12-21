export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  theme = "light",
  className = "",
}) {
  const dark = theme === "dark";

  return (
    <div className={`max-w-[850px] ${className}`}>
      {eyebrow && (
        <span
          className={[
            "section-eyebrow",
            dark ? "section-eyebrow--light" : "",
          ].join(" ")}
        >
          {eyebrow}
        </span>
      )}

      <h2
        id={id}
        className={[
          "text-balance text-[clamp(2rem,4vw,3.5rem)]",
          "font-medium leading-[1.12] tracking-[-0.045em]",
          dark
            ? "text-white"
            : "text-[var(--bmc-dark)]",
        ].join(" ")}
      >
        {title}
      </h2>

      {description && (
        <p
          className={[
            "mt-5 max-w-[700px] text-base leading-8 lg:text-lg",
            dark
              ? "text-white/75"
              : "text-[var(--bmc-muted)]",
          ].join(" ")}
        >
          {description}
        </p>
      )}
    </div>
  );
}