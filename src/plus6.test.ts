import assert from "node:assert/strict";
import test from "node:test";

import { plus6 } from "./plus6.ts";

void test("plus6", () => {
  assert.equal(plus6(1), 7);
});
