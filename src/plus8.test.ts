import assert from "node:assert/strict";
import test from "node:test";

import { plus8 } from "./plus8.ts";

void test("plus8", () => {
  assert.equal(plus8(1), 9);
});
