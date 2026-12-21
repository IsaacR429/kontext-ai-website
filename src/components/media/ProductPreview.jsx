import ProductMedia from "./ProductMedia.jsx";

const productImages = import.meta.glob(
  "../../assets/images/products/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

export default function ProductPreview({ compact = false,
  product,
  showImage = true,
  integrated = false,
  alt,
  children,
}) {
  if (integrated && !showImage) {
    return (
      <div className="relative isolate overflow-hidden rounded-[var(--bmc-radius-xl)] bg-[var(--bmc-navy)] text-white">
        {children}
      </div>
    );
  }

  const source = showImage ? productImages[
    `../../assets/images/products/${product.imageName}`
  ] : undefined;

  return (
    <div
      className="
        rounded-[var(--bmc-radius-2xl)]
        bg-[var(--bmc-navy)]
        p-3 text-white sm:p-5
      "
    >
      <ProductMedia
        source={source}
        alt={alt}
        className={compact ? "min-h-[130px] sm:min-h-[150px]" : "min-h-[280px] sm:min-h-[340px]"}
      >
        {children}
      </ProductMedia>
    </div>
  );
}
