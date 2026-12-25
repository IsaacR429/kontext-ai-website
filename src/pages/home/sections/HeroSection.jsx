import { shouldDeferVideo } from "../../../utils/videoDelivery.js";
import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useReducedMotion from "../../../hooks/useReducedMotion.js";
import { useTranslation } from "react-i18next";

import Container from "../../../components/ui/Container.jsx";
import ActionLink from "../../../components/ui/ActionLink.jsx";

import {
  getPagePath,
} from "../../../data/navigation.js";

const posterAssets = import.meta.glob(
  "../../../assets/images/africa/africa-hero.{webp,jpg,jpeg,png}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const heroPoster = Object.values(posterAssets)[0];

const videoAssets = import.meta.glob(
  "../../../assets/video/africa-hero.mp4",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const heroVideo = Object.values(videoAssets)[0];

export default function HeroSection() {
  const reducedMotion = useReducedMotion();

  const videoSource = reducedMotion
    ? undefined
    : heroVideo;

  return (
    <HeroContent
      key={reducedMotion ? "static" : "motion"}
      videoSource={videoSource}
    />
  );
}

function HeroContent({ videoSource }) {
  const [deferred, setDeferred] = useState(shouldDeferVideo);
  const videoRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoAvailable = Boolean(
    videoSource && !videoFailed
  );

  const showVideo = videoAvailable && hasFrame;

  function togglePlayback() {
    if (deferred) {
      setDeferred(false);
      return;
    }

    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      video.play().catch(() => {
        setPlaying(false);
      });
    } else {
      video.pause();
    }
  }
  const { language } = useParams();

  const { t } = useTranslation(["home", "common"], {
    lng: language,
  });

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="
        relative isolate min-h-[480px]
        overflow-hidden
        bg-[var(--bmc-dark)]
        text-white
        lg:min-h-[520px]
      "
    >
      {/* Optional regional photograph */}
      {heroPoster && (
        <img
          src={heroPoster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="
            absolute inset-0
            h-full w-full
            object-cover object-center
          "
        />
      )}

      {/* Optional cinematic background video */}
      {videoAvailable && !deferred && (
        <video
          ref={videoRef}
          src={videoSource}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => {
            setPlaying(true);
            setHasFrame(true);
          }}
          onPause={() => setPlaying(false)}
          onError={() => {
            setPlaying(false);
            setHasFrame(false);
            setVideoFailed(true);
          }}
          className={[
            "pointer-events-none absolute inset-0",
            "h-full w-full object-cover object-center",
            "transition-opacity duration-500",
            showVideo ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      )}

      {/* Corporate depth and readable text overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: heroPoster || showVideo
            ? `linear-gradient(
                90deg,
                rgba(16,41,33,0.97) 0%,
                rgba(16,41,33,0.87) 35%,
                rgba(16,41,33,0.64) 65%,
                rgba(16,41,33,0.28) 100%
              )`
            : `linear-gradient(
                115deg,
                #102921 0%,
                #173b32 60%,
                #234d3e 100%
              )`,
        }}
      />

      {/* Bottom depth */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-t
          from-[#102921]/85
          via-transparent
          to-[#102921]/10
        "
      />

      {/* Refined regional geometric texture */}
      <div
        aria-hidden="true"
        className="regional-pattern"
      />

      <Container>
        <div
          className="
            relative z-10
            flex min-h-[480px] flex-col
            justify-center
            py-10
            sm:py-12
            lg:min-h-[520px]
            lg:py-16
          "
        >
          {/* Primary editorial content */}
          <div className="max-w-[1000px]">

            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="
                  h-px w-8 shrink-0
                  bg-[var(--bmc-blue-light)]
                "
              />

              <span
                className="
                  text-[11px] font-semibold
                  uppercase leading-6
                  tracking-[0.18em]
                  text-[var(--bmc-blue-light)]
                  sm:text-xs
                "
              >
                {t("common:brand.name")}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="
                mt-5 max-w-[1000px]
                text-balance
                text-[clamp(2.35rem,5.2vw,4.85rem)]
                font-medium leading-[1.08]
                tracking-[-0.05em]
              "
            >
              <span className="block">
                {t("hero.headlinePrimary")}
              </span>

              <span
                className="
                  mt-1 block
                  text-[var(--bmc-africa-sand)]
                "
              >
                {t("hero.headlineSecondary")}
              </span>
            </h1>

            <p
              className="
                mt-5 max-w-[720px]
                text-base leading-8
                text-white/80
                lg:text-[1.08rem]
              "
            >
              {t("hero.description")}
            </p>

            <div
              className="
                mt-7 flex flex-col gap-3
                sm:flex-row sm:flex-wrap
              "
            >
              <ActionLink
                to={getPagePath(language, "expertise")}
                variant="light"
                className="w-full sm:w-auto"
              >
                {t("common:actions.exploreExpertise")}
              </ActionLink>

              <ActionLink
                to={getPagePath(language, "contact")}
                variant="outlineLight"
                className="w-full sm:w-auto"
              >
                {t("common:actions.contact")}
              </ActionLink>
            </div>

            {videoAvailable && (
              <button
                type="button"
                onClick={togglePlayback}
                className="
                  mt-5 inline-flex min-h-11
                  items-center gap-3
                  rounded-md px-2
                  text-xs font-medium
                  text-white/80
                  transition-colors duration-300
                  hover:text-white
                  focus-visible:outline-white
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    flex h-8 w-8
                    items-center justify-center
                    rounded-full border border-white/30
                    bg-white/5
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                  >
                    {playing ? (
                      <path
                        d="M9 5V19M15 5V19"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    ) : (
                      <path
                        d="M9 5L19 12L9 19V5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    )}
                  </svg>
                </span>

                {t(
                  playing
                    ? "common:accessibility.pauseVideo"
                    : "common:accessibility.playVideo"
                )}
              </button>
            )}
          </div>

        </div>
      </Container>
    </section>
  );
}
