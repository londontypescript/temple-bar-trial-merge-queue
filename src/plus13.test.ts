import assert from "node:assert/strict";
import test from "node:test";

import { plus13 } from "./plus13.ts";

void test("plus13", () => {
  assert.equal(plus13(1), 14);
});
