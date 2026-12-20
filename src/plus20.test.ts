import assert from "node:assert/strict";
import test from "node:test";

import { plus20 } from "./plus20.ts";

void test("plus20", () => {
  assert.equal(plus20(1), 21);
});
