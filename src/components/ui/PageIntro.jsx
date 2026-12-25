import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Container from "./Container.jsx";
import BackgroundMedia from "../media/BackgroundMedia.jsx";

const mediaAssets = import.meta.glob(
  "../../assets/video/page-intros/*.{mp4,webp}",
  { eager: true, query: "?url", import: "default" },
);

export default function PageIntro({
  eyebrow,
  title,
  description,
  children,
  id = "page-heading",
  mediaId,
  compact = false,
}) {
  const { language } = useParams();
  const { t } = useTranslation("common", { lng: language });

  const base = "../../assets/video/page-intros/";

  const videoSource = mediaId
    ? mediaAssets[`${base}${mediaId}-hero.mp4`]
    : undefined;

  const posterSource = mediaId
    ? mediaAssets[`${base}${mediaId}-hero.webp`]
    : undefined;

  return (
    <section
      aria-labelledby={id}
      data-kai-intro={mediaId || undefined}
      className="bg-[var(--bmc-navy)] text-white"
    >
      <BackgroundMedia
        videoSource={videoSource}
        posterSource={posterSource}
        playLabel={t("accessibility.playVideo")}
        pauseLabel={t("accessibility.pauseVideo")}
        className={
          compact
            ? "py-10 lg:py-14"
            : "py-20 lg:py-28"
        }
      >
        {({ hasMedia, control }) => (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: hasMedia
                  ? `linear-gradient(
                      90deg,
                      rgba(16,41,33,0.98) 0%,
                      rgba(16,41,33,0.91) 35%,
                      rgba(16,41,33,0.75) 65%,
                      rgba(16,41,33,0.30) 100%
                    )`
                  : `radial-gradient(
                      ellipse at 100% 0%,
                      rgba(40,100,72,0.18),
                      transparent 65%
                    )`,
              }}
            />

            <div aria-hidden="true" className="regional-pattern" />

            <Container>
              <div className="relative z-10 max-w-[1050px]">
                {eyebrow && (
                  <span className="section-eyebrow section-eyebrow--light">
                    {eyebrow}
                  </span>
                )}

                <h1
                  id={id}
                  className={[
                    "max-w-[1000px] text-balance font-medium",
                    "leading-[1.08] tracking-[-0.05em] text-white",
                    compact
                      ? "text-[clamp(2rem,4.2vw,3.6rem)]"
                      : "text-[clamp(2.6rem,5.5vw,4.8rem)]",
                  ].join(" ")}
                >
                  {title}
                </h1>

                {description && (
                  <p className={[
                    "max-w-[850px] text-base text-white/80",
                    compact
                      ? "mt-4 max-w-[720px] leading-7"
                      : "mt-7 leading-8 lg:text-lg lg:leading-9",
                  ].join(" ")}>
                    {description}
                  </p>
                )}

                {children && (
                  <div className={compact ? "mt-5" : "mt-9"}>
                    {children}
                  </div>
                )}

                {control}
              </div>
            </Container>
          </>
        )}
      </BackgroundMedia>
    </section>
  );
}
