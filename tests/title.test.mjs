import assert from "node:assert/strict";
import test from "node:test";
import { translations } from "../src/lib/i18n.ts";
import { publicPages, site } from "../src/lib/site.ts";

const title = "Brick Breaker AI CLUB";

test("the game title is the same in both languages and in the site metadata", () => {
  assert.equal(translations.it.title, title);
  assert.equal(translations.en.title, title);
  assert.equal(site.name, title);
  assert.equal(publicPages.find(({ path }) => path === "/").title, title);
});
