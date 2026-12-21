import HomeProductTeaser from "./HomeProductTeaser.jsx";

import { getProduct } from "../../../data/products.js";

const product = getProduct("kontextai");

const visualStepIds = Object.freeze([
  "capture",
  "structure",
  "delivery",
]);

export default function KontextAISection() {
  return (
    <section
      id="kontextai"
      aria-labelledby="kontextai-heading"
      className="bg-white text-[var(--bmc-dark)] rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] border-t-[3px] border-t-[var(--bmc-blue)] p-5 lg:p-6"
    >
      <HomeProductTeaser
        product={product}
        visualStepIds={visualStepIds}
      />
    </section>
  );
}
