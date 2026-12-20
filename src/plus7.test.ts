import assert from "node:assert/strict";
import test from "node:test";

import { plus7 } from "./plus7.ts";

void test("plus7", () => {
  assert.equal(plus7(1), 8);
});
