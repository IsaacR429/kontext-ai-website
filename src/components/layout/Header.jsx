import ActionLink from "../ui/ActionLink.jsx";
import { useEffect, useRef, useState } from "react";

import {
  Link,
  NavLink,
  useLocation,
  useParams,
} from "react-router-dom";

import { useTranslation } from "react-i18next";

import kontextLogo from "../../assets/branding/initiatives/kontextai-logo.webp";

import Container from "../ui/Container.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

import {
  PRIMARY_NAVIGATION,
  getPagePath,
  getSitePage,
} from "../../data/navigation.js";

function MenuIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6"
    >
      <path
        d={open
          ? "M6 6L18 18M18 6L6 18"
          : "M4 7H20M4 12H20M4 17H20"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ContactLink({ language, label, onClick }) {
  return (
    <ActionLink
      to={getPagePath(language, "contact")}
      onClick={onClick}
    >
      {label}
    </ActionLink>
  );
}
export default function Header() {
  const { language } = useParams();
  const location = useLocation();

  const { t } = useTranslation("common", {
    lng: language,
  });

  const [openLocation, setOpenLocation] = useState(null);
  const menuButtonRef = useRef(null);

  const menuOpen = openLocation === location;

  function closeMenu() {
    setOpenLocation(null);
  }

  function closeMenuAndRestoreFocus() {
    closeMenu();
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");

    function handleViewportChange(event) {
      if (event.matches) {
        setOpenLocation(null);
      }
    }

    desktop.addEventListener("change", handleViewportChange);

    return () => {
      desktop.removeEventListener("change", handleViewportChange);
    };
  }, []);

  const contactPage = getSitePage("contact");

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-[var(--bmc-border)]
        bg-white/95 shadow-sm backdrop-blur-md
      "
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      <Container>
        <div
          className="
            flex h-[var(--bmc-header-height)]
            items-center justify-between
            gap-3 xl:gap-5
          "
        >
          {/* KONTEXT AI */}
          <Link
            to={getPagePath(language, "home")}
            onClick={closeMenu}
            aria-label={`${t("brand.name")} - ${t("navigation.home")}`}
            className="
              flex min-w-0 flex-col xl:shrink-0
              items-start justify-center
              gap-0.5
            "
          >
            <img
              src={kontextLogo} alt="" width="2048" height="682" className="h-auto w-[138px] sm:w-[156px] lg:w-[165px] max-w-full object-contain"
            />

            <span
              className="
                self-end text-[9px] font-semibold
                uppercase leading-none
                tracking-[0.25em] regional-brand-signature
                text-[var(--bmc-blue)]
              "
            >
              {t("brand.region")}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label={t("accessibility.primaryNavigation")}
            className="
              hidden h-full items-center
              gap-4 xl:flex 2xl:gap-6
            "
          >
            {PRIMARY_NAVIGATION.map((page) => (
              <NavLink
                key={page.id}
                to={getPagePath(language, page.id)}
                end={page.id === "home"}
                className={({ isActive }) => [
                  "kai-desktop-nav-link relative inline-flex h-full items-center",
                  "whitespace-nowrap text-[13px] font-semibold",
                  "transition-colors duration-300",
                  "after:absolute after:bottom-2 after:left-1/2 after:-translate-x-1/2",
                  "after:h-[2px] after:w-6 after:rounded-full",
                  "after:origin-center after:bg-[var(--bmc-blue)]",
                  "after:transition-transform after:duration-300",
                  isActive
                    ? "text-[var(--bmc-dark)] after:scale-x-100"
                    : "text-[var(--bmc-muted)] after:scale-x-0 hover:after:scale-x-100 hover:text-[var(--bmc-dark)]",
                ].join(" ")}
              >
                {t(page.labelKey)}
              </NavLink>
            ))}
          </nav>

          {/* Language and contact controls */}
          <div className="flex shrink-0 items-center gap-2 xl:gap-3">
            <LanguageSwitcher onNavigate={closeMenu} />

            <div className="hidden xl:block [&_a]:min-h-11 [&_a]:rounded-lg [&_a]:px-4 [&_a]:py-2 [&_a]:text-sm">
              <ContactLink
                language={language}
                label={t(contactPage.labelKey)}
              />
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={t(
                menuOpen
                  ? "accessibility.closeMenu"
                  : "accessibility.openMenu"
              )}
              onClick={() => {
                setOpenLocation(
                  menuOpen ? null : location
                );
              }}
              className="
                inline-flex h-11 w-11
                items-center justify-center
                rounded-lg
                border border-[var(--bmc-border)]
                text-[var(--bmc-dark)]
                transition-colors duration-300
                hover:bg-[var(--bmc-surface)]
                xl:hidden
              "
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </Container>

      {/* Responsive navigation */}
      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="
          max-h-[calc(100dvh_-_var(--bmc-header-height))]
          overflow-y-auto
          border-t border-[var(--bmc-border)]
          bg-white xl:hidden
        "
      >
        <Container>
          <nav
            aria-label={t("accessibility.mobileNavigation")}
            className="flex flex-col gap-1 py-5"
          >
            {PRIMARY_NAVIGATION.map((page) => (
              <NavLink
                key={page.id}
                to={getPagePath(language, page.id)}
                end={page.id === "home"}
                onClick={closeMenuAndRestoreFocus}
                className={({ isActive }) => [
                  "rounded-lg px-4 py-3 text-sm font-semibold",
                  "transition-colors duration-300",
                  isActive
                    ? "bg-[var(--bmc-surface)] text-[var(--bmc-blue)]"
                    : "text-[var(--bmc-dark)] hover:bg-[var(--bmc-surface)]",
                ].join(" ")}
              >
                {t(page.labelKey)}
              </NavLink>
            ))}

            <div className="mt-4 border-t border-[var(--bmc-border)] pt-5">
              <ContactLink
                language={language}
                label={t(contactPage.labelKey)}
                onClick={closeMenuAndRestoreFocus}
              />
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
