import assert from "node:assert/strict";
import test from "node:test";
import { CONTACT_RATE_LIMIT, isRateLimited } from "./rate-limit.ts";

test("isRateLimited allows maxHits within the window", () => {
  const key = `test-allow-${Date.now()}`;

  for (let i = 0; i < CONTACT_RATE_LIMIT.maxHits; i += 1) {
    assert.equal(isRateLimited(key), false);
  }
});

test("isRateLimited blocks the next hit in the same window", () => {
  const key = `test-block-${Date.now()}`;

  for (let i = 0; i < CONTACT_RATE_LIMIT.maxHits; i += 1) {
    isRateLimited(key);
  }

  assert.equal(isRateLimited(key), true);
});
