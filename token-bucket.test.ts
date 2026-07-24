import { TokenBucket } from "./token-bucket.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("refills over time", () => {
  let clock = 0;
  const tb = new TokenBucket(1, 1, () => clock);
  assert.ok(tb.allow());
  assert.ok(!tb.allow());
  clock = 1;
  assert.ok(tb.allow());
});
