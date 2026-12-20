import assert from "node:assert/strict";
import test from "node:test";

import { plus23 } from "./plus23.ts";

void test("plus23", () => {
  assert.equal(plus23(1), 24);
});
