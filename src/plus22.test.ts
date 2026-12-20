import assert from "node:assert/strict";
import test from "node:test";

import { plus22 } from "./plus22.ts";

void test("plus22", () => {
  assert.equal(plus22(1), 23);
});
