import { shouldDeferVideo } from "../../utils/videoDelivery.js";
import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotion.js";

export default function BackgroundMedia(props) {
  const reducedMotion = useReducedMotion();

  return (
    <MediaSurface
      {...props}
      key={`${props.videoSource ?? "static"}-${reducedMotion}`}
      videoSource={reducedMotion ? undefined : props.videoSource}
    />
  );
}

function MediaSurface({
  videoSource,
  posterSource,
  playLabel,
  pauseLabel,
  className = "",
  children,
}) {
  const [deferred, setDeferred] = useState(shouldDeferVideo);
  const regionRef = useRef(null);
  const videoRef = useRef(null);

  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [entered, setEntered] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  const available = Boolean(videoSource && !failed);
  const mounted = available && entered && !deferred;

  useEffect(() => {
    if (!videoSource || !regionRef.current) return;

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);

        if (entry.isIntersecting) {
          setEntered(true);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(regionRef.current);

    return () => observer.disconnect();
  }, [videoSource]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (visible && !userPaused && mounted) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [visible, userPaused, mounted]);

  function togglePlayback() {
    if (deferred) {
      setUserPaused(false);
      setDeferred(false);
      return;
    }

    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  }

  const control = available ? (
    <button
      type="button"
      disabled={!entered}
      onClick={togglePlayback}
      className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-md px-2 text-xs font-medium text-white/90 hover:text-white focus-visible:outline-white disabled:opacity-50"
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/20"
      >
        {playing ? "\u2161" : "\u25B6"}
      </span>

      {playing ? pauseLabel : playLabel}
    </button>
  ) : null;

  return (
    <div
      ref={regionRef}
      className={`relative isolate overflow-hidden ${className}`}
    >
      {posterSource && (
        <img
          src={posterSource}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {mounted && (
        <video
          ref={videoRef}
          src={videoSource}
          poster={posterSource}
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
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {children({
        hasMedia: Boolean(posterSource || mounted),
        control,
      })}
    </div>
  );
}
