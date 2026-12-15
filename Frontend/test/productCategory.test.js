import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesCategory } from "../src/utils/productCategory.js";

test("matches home category aliases to stored product categories", () => {
  assert.equal(matchesCategory("Smartphones", "mobiles"), true);
  assert.equal(matchesCategory("Mobile/electronic accessories", "mobiles"), true);
  assert.equal(matchesCategory("Audio — earbuds/headphones/speakers", "audio"), true);
  assert.equal(matchesCategory("TVs & entertainment", "electronics"), true);
  assert.equal(matchesCategory("Women's fashion", "electronics"), false);
});

test("matches actual category values case-insensitively", () => {
  assert.equal(matchesCategory("Laptops", "laptops"), true);
  assert.equal(matchesCategory("Home appliances", "HOME APPLIANCES"), true);
});
