import assert from "node:assert/strict";
import test from "node:test";

import { plus18 } from "./plus18.ts";

void test("plus18", () => {
  assert.equal(plus18(1), 19);
});
