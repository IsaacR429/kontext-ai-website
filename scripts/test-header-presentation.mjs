import assert from "node:assert/strict";
import fs from "node:fs";

const header = fs.readFileSync("src/components/layout/Header.jsx", "utf8");
const language = fs.readFileSync("src/components/layout/LanguageSwitcher.jsx", "utf8");
const css = fs.readFileSync("src/styles/index.css", "utf8");

const headerContracts = [
  "PRIMARY_NAVIGATION.map",
  "getPagePath(language, \"home\")",
  "getPagePath(language, \"contact\")",
  "end={page.id === \"home\"}",
  "window.matchMedia(\"(min-width: 1280px)\")",
  "aria-controls=\"mobile-navigation\"",
  "aria-expanded={menuOpen}",
  "hidden={!menuOpen}",
  "event.key === \"Escape\"",
  "menuButtonRef.current?.focus()",
  "closeMenuAndRestoreFocus",
  "h-[var(--bmc-header-height)]",
  "max-h-[calc(100dvh_-_var(--bmc-header-height))]",
  "<LanguageSwitcher onNavigate={closeMenu}",
  "src={kontextLogo}",
  "after:w-6 after:rounded-full",
  "after:origin-center"
];

const languageContracts = [
  "SUPPORTED_LANGUAGES.map",
  "getLanguageSwitchTarget(location, code)",
  "aria-current=",
  "aria-label={languageNames[code]}",
  "hrefLang={code}",
  "lang={code}",
  "event.preventDefault()",
  "onNavigate?.()",
  "min-h-11 min-w-11",
  "bg-white text-[var(--bmc-blue)] shadow-sm"
];

for (const fragment of headerContracts) {
  assert.ok(header.includes(fragment), fragment);
}

for (const fragment of languageContracts) {
  assert.ok(language.includes(fragment), fragment);
}

assert.ok(css.includes("--bmc-header-height: 72px;"));
assert.ok(css.includes("--bmc-header-height: 74px;"));
assert.ok(css.includes("scroll-padding-top: calc(var(--bmc-header-height) + 16px)"));

console.log("Compact synchronized header heights: PASS");
console.log("KONTEXT AI corporate branding verified: PASS");
console.log("Responsive navigation contracts preserved: PASS");
console.log("Accessible language selector contracts: PASS");
console.log("Keyboard and mobile menu contracts: PASS");
console.log("Shared scroll offset preserved: PASS");
