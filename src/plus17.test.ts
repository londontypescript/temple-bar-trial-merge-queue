import assert from "node:assert/strict";
import test from "node:test";

import { plus17 } from "./plus17.ts";

void test("plus17", () => {
  assert.equal(plus17(1), 18);
});
