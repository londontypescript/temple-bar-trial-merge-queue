import assert from "node:assert/strict";
import test from "node:test";

import { plus24 } from "./plus24.ts";

void test("plus24", () => {
  assert.equal(plus24(1), 25);
});
