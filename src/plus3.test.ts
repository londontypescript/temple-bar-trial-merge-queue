import assert from "node:assert/strict";
import test from "node:test";

import { plus3 } from "./plus3.ts";

void test("plus3", () => {
  assert.equal(plus3(1), 4);
});
