import { shouldDeferVideo } from "../../utils/videoDelivery.js";
import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import ProductPreview from "./ProductPreview.jsx";

const productVideoAssets = import.meta.glob(
  "../../assets/video/products/*.{mp4,webp}",
  { eager: true, query: "?url", import: "default" },
);

const mediaNames = Object.freeze({
  govknowledge: "govknowledge",
  kontextai: "kontextai-capture-hub",
});

export default function ProductVideoBand({ product, children, t }) {
  const [deferred, setDeferred] = useState(shouldDeferVideo);
  const bandRef = useRef(null);
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  const name = mediaNames[product.id];
  const base = "../../assets/video/products/";

  const videoSource = productVideoAssets[`${base}${name}.mp4`];
  const posterSource = productVideoAssets[`${base}${name}.webp`];

  useEffect(() => {
    const element = bandRef.current;

    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);

        if (!entry.isIntersecting) {
          setPlaying(false);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function togglePlayback() {
    if (playing) {
      setUserPaused(true);
      setPlaying(false);
      return;
    }

    setUserPaused(false);
    videoRef.current?.play().catch(() => setPlaying(false));
  }

  if (!videoSource && !posterSource) {
    return (
      <ProductPreview
        product={product}
        alt={t(`${product.translationKey}.visual.imageAlt`)}
        compact
      >
        {children}
      </ProductPreview>
    );
  }

  return (
    <div
      ref={bandRef}
      className="
        relative isolate -mx-5 flex min-h-[220px]
        flex-col justify-center overflow-hidden
        bg-[var(--bmc-dark)] px-5 py-4
        text-white lg:-mx-6 lg:px-6
      "
    >
      {posterSource && (
        <img
          src={posterSource}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {videoSource && visible && !reducedMotion && !userPaused && !failed && !deferred && (
        <video
          ref={videoRef}
          src={videoSource}
          poster={posterSource}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#102921]/70"
      />

      <div className="relative z-10">
        {children}

        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-[11px] text-white/80">
            {t("homepageMedia.illustration")}
          </span>

          {videoSource && visible && !reducedMotion && !failed && (
            <button
              type="button"
              onClick={() => {
                if (deferred) {
                  setUserPaused(false);
                  setDeferred(false);
                  return;
                }

                togglePlayback();
              }}
              aria-label={`${t(
                playing
                  ? "common:accessibility.pauseVideo"
                  : "common:accessibility.playVideo",
              )} - ${product.name}`}
              className="
                inline-flex min-h-11 min-w-11
                items-center justify-center
                rounded-full border border-white/30
                bg-[#102921]/60 text-sm text-white
                hover:bg-[#102921]/90
              "
            >
              <span aria-hidden="true">
                {playing ? "II" : "\u25B6"}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}



const defaultVisualSteps = Object.freeze({
  govknowledge: Object.freeze(["documents", "questions", "answers"]),
  kontextai: Object.freeze(["capture", "structure", "delivery"]),
});

export function ProductConcept({ product, visualStepIds = defaultVisualSteps[product.id], t, visualPrefix }) {
  const prefix = visualPrefix ?? product.translationKey;

  return (
    <div className="w-full p-2">
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-[var(--bmc-blue-light)]">
        {t(`${prefix}.visual.title`)}
      </p>

      <ol className="grid gap-2 sm:grid-cols-3">
        {visualStepIds.map((id, index) => (
          <li
            key={id}
            className="flex min-w-0 flex-col items-center rounded-lg border border-white/20 bg-[#102921]/75 p-3 text-center"
          >
            <span
              aria-hidden="true"
              className="text-sm font-semibold text-[var(--bmc-blue-light)]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="mt-2 text-xs font-medium leading-5 text-white">
              {t(`${prefix}.visual.steps.${id}`)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

