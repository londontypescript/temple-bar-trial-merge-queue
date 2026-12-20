import assert from "node:assert/strict";
import test from "node:test";

import { plus2 } from "./plus2.ts";

void test("plus2", () => {
  assert.equal(plus2(1), 3);
});
