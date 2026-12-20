import assert from "node:assert/strict";
import test from "node:test";

import { plus4 } from "./plus4.ts";

void test("plus4", () => {
  assert.equal(plus4(1), 5);
});
