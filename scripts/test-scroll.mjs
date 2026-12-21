import assert from "node:assert/strict";

import {
  getPageIdentity,
  getScrollAction,
} from "../src/utils/scroll.js";

assert.equal(getPageIdentity("/fr/"), "/");
assert.equal(getPageIdentity("/en"), "/");

assert.equal(
  getPageIdentity("/fr/products/govknowledge/"),
  "/products/govknowledge",
);

console.log("Language-independent page identity: PASS");

assert.deepEqual(
  getScrollAction(null, {
    pathname: "/fr/",
  }),
  { kind: "top" },
);

console.log("Initial page scroll: PASS");

assert.deepEqual(
  getScrollAction(
    { pathname: "/fr/" },
    { pathname: "/fr/expertise" },
  ),
  { kind: "top" },
);

console.log("Page navigation scroll reset: PASS");

assert.deepEqual(
  getScrollAction(
    { pathname: "/fr/expertise" },
    { pathname: "/en/expertise" },
  ),
  { kind: "preserve" },
);

console.log("Language switching scroll preservation: PASS");

assert.deepEqual(
  getScrollAction(
    {
      pathname: "/fr/products",
      search: "?source=a",
    },
    {
      pathname: "/fr/products",
      search: "?source=b",
    },
  ),
  { kind: "preserve" },
);

console.log("Query-only navigation: PASS");

assert.deepEqual(
  getScrollAction(
    { pathname: "/fr/products" },
    {
      pathname: "/fr/products",
      hash: "#overview",
    },
  ),
  {
    kind: "anchor",
    id: "overview",
    fallbackToTop: false,
  },
);

console.log("Section anchor navigation: PASS");

assert.deepEqual(
  getScrollAction(
    null,
    {
      pathname: "/en/products",
      hash: "#overview",
    },
  ),
  {
    kind: "anchor",
    id: "overview",
    fallbackToTop: true,
  },
);

console.log("Direct anchor URL: PASS");

assert.deepEqual(
  getScrollAction(
    {
      pathname: "/fr/products",
      hash: "#overview",
    },
    {
      pathname: "/en/products",
      hash: "#overview",
    },
  ),
  { kind: "preserve" },
);

console.log("Language switching with anchor: PASS");

assert.deepEqual(
  getScrollAction(
    { pathname: "/fr/" },
    {
      pathname: "/fr/products",
      hash: "#%E0%A4%A",
    },
  ),
  { kind: "top" },
);

console.log("Malformed anchor handling: PASS");

console.log("\nAll scroll foundation tests: PASS");