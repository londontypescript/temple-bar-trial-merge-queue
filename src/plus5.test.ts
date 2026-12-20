import assert from "node:assert/strict";
import test from "node:test";

import { plus5 } from "./plus5.ts";

void test("plus5", () => {
  assert.equal(plus5(1), 6);
});
