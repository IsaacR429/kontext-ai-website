import { useState } from "react";

const brandAssets = import.meta.glob(
  "../../assets/branding/{govknowledge,kontextai}-logo.png",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

export default function ProductBrand({
  product,
  className = "",
}) {
  const [failedSource, setFailedSource] = useState(null);

  const source = product.logoName
    ? brandAssets[`../../assets/branding/${product.logoName}`]
    : undefined;

  // Preserve an accessible product name when no logo is available.
  if (!source || source === failedSource) {
    return (
      <span className={className}>
        {product.name}
      </span>
    );
  }

  return (
    <span
      className={[
        "inline-flex max-w-full items-center",
        "rounded-[var(--bmc-radius-md)]",
        "bg-white px-4 sm:px-6",
        className,
      ].join(" ")}
    >
      <img
        src={source}
        alt={product.name}
        decoding="async"
        onError={() => setFailedSource(source)}
        className="
          block h-auto w-full max-w-[420px]
          object-contain
        "
      />
    </span>
  );
}