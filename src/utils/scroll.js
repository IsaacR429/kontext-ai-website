import {
  isSupportedLanguage,
} from "../i18n/routing.js";

export function getPageIdentity(pathname) {
  const segments = pathname.split("/").slice(1);

  if (isSupportedLanguage(segments[0])) {
    segments.shift();
  }

  const path = `/${segments.join("/")}`;

  return path.replace(/\/+$/, "") || "/";
}

export function getScrollAction(previous, current) {
  const pageChanged =
    !previous ||
    getPageIdentity(previous.pathname) !==
      getPageIdentity(current.pathname);

  const hashChanged =
    (previous?.hash ?? "") !== (current.hash ?? "");

  if (current.hash && (pageChanged || hashChanged)) {
    try {
      const id = decodeURIComponent(
        current.hash.slice(1),
      );

      if (id) {
        return {
          kind: "anchor",
          id,
          fallbackToTop: pageChanged,
        };
      }
    } catch {
      // Invalid URL fragments must not break navigation.
    }
  }

  if (pageChanged) {
    return { kind: "top" };
  }

  return { kind: "preserve" };
}