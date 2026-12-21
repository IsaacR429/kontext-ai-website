import { Link } from "react-router-dom";

import Container from "../ui/Container.jsx";

import {
  getProductSections,
} from "../../data/productSections.js";

import {
  getProductPath,
} from "../../data/productNavigation.js";

export default function ProductSectionNavigation({
  product,
  language,
  t,
}) {
  const sections = getProductSections(product.id);

  if (!sections.length) {
    return null;
  }

  return (
    <nav
      aria-label={t("pageNavigation.label")}
      className="
        border-y border-[var(--bmc-border)]
        bg-white py-4
      "
    >
      <Container>
        <p className="mb-2 text-xs font-semibold text-[var(--bmc-muted)]">
          {t("pageNavigation.label")}
        </p>

        <ul className="flex flex-wrap gap-x-2 gap-y-1">
          {sections.map((section) => (
            <li key={section.anchor}>
              <Link
                to={{
                  pathname: getProductPath(language, product.id),
                  hash: `#${section.anchor}`,
                }}
                className="
                  inline-flex min-h-11 items-center
                  rounded-[var(--bmc-radius-sm)]
                  px-3 text-sm font-medium
                  text-[var(--bmc-text)]
                  transition-colors
                  hover:bg-[var(--bmc-surface)]
                  hover:text-[var(--bmc-blue)]
                "
              >
                {t(section.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
