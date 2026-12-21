import { useState } from "react";

export default function ProductMedia({
  source,
  alt,
  children,
  className = "",
}) {
  const [failedSource, setFailedSource] = useState(null);

  const imageAvailable = Boolean(
    source && source !== failedSource,
  );

  return (
    <div
      className={[
        "relative flex min-w-0 items-center justify-center",
        "overflow-hidden rounded-[var(--bmc-radius-xl)]",
        "border border-white/15 bg-white/[0.04]",
        "p-5 sm:p-8",
        className,
      ].join(" ")}
    >
      {imageAvailable ? (
        <img
          src={source}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSource(source)}
          className="
            h-auto w-full
            rounded-[var(--bmc-radius-md)]
            object-contain
          "
        />
      ) : (
        children
      )}
    </div>
  );
}