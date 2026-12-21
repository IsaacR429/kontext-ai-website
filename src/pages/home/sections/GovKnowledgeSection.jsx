import HomeProductTeaser from "./HomeProductTeaser.jsx";

import { getProduct } from "../../../data/products.js";

const product = getProduct("govknowledge");

const visualStepIds = Object.freeze([
  "documents",
  "questions",
  "answers",
]);

export default function GovKnowledgeSection() {
  return (
    <section
      id="govknowledge"
      aria-labelledby="govknowledge-heading"
      className="bg-white text-[var(--bmc-dark)] rounded-[var(--bmc-radius-lg)] border border-[var(--bmc-border)] border-t-[3px] border-t-[var(--bmc-blue)] p-5 lg:p-6"
    >
      <HomeProductTeaser
        product={product}
        visualStepIds={visualStepIds}
      />
    </section>
  );
}
