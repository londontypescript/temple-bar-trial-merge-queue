import assert from "node:assert/strict";
import test from "node:test";

import { plus9 } from "./plus9.ts";

void test("plus9", () => {
  assert.equal(plus9(1), 10);
});
