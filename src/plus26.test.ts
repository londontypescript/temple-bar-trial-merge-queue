import assert from "node:assert/strict";
import test from "node:test";

import { plus26 } from "./plus26.ts";

void test("plus26", () => {
  assert.equal(plus26(1), 27);
});
