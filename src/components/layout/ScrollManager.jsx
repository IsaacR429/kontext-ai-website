import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import {
  getScrollAction,
} from "../../utils/scroll.js";

export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const previous = useRef(null);

  useEffect(() => {
    const current = { pathname, hash };

    const action = getScrollAction(
      previous.current,
      current,
    );

    previous.current = current;

    if (action.kind === "anchor") {
      const target = document.getElementById(action.id);

      if (target) {
        target.scrollIntoView({
          behavior: "instant",
          block: "start",
        });

        return;
      }

      if (!action.fallbackToTop) {
        return;
      }
    }

    if (
      action.kind === "top" ||
      action.kind === "anchor"
    ) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }
  }, [pathname, hash]);

  return null;
}