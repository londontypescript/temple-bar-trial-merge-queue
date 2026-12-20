import assert from "node:assert/strict";
import test from "node:test";

import { plus15 } from "./plus15.ts";

void test("plus15", () => {
  assert.equal(plus15(1), 16);
});
