import assert from "node:assert/strict";
import test from "node:test";

import { plus16 } from "./plus16.ts";

void test("plus16", () => {
  assert.equal(plus16(1), 17);
});
