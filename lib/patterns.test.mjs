import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { getPatternsForPage, PAGE_LABELS, PATTERNS, pathToPageKey } from "./patterns.ts";

test("each path shows its own patterns", () => {
  assert.equal(pathToPageKey("/"), "home");
  assert.equal(pathToPageKey("/account"), "account");
  assert.equal(pathToPageKey("/patterns"), "global");
  assert.ok(getPatternsForPage("global").every((p) => p.pages.includes("global")));
});

test("every page has patterns and can be reached by a link", () => {
  const links = ["components/SiteHeader.tsx", "app/pricing/page.tsx"]
    .map((file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8"))
    .join("");
  for (const page of Object.keys(PAGE_LABELS)) {
    assert.ok(PATTERNS.some((p) => p.pages.includes(page)), page);
    if (page !== "global" && page !== "home") assert.match(links, new RegExp(`"/${page}"`));
  }
});
