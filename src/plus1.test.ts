import assert from "node:assert/strict";
import test from "node:test";

import { plus1 } from "./plus1.ts";

void test("plus1", () => {
  assert.equal(plus1(1), 2);
});
