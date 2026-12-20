import assert from "node:assert/strict";
import test from "node:test";

import { plus19 } from "./plus19.ts";

void test("plus19", () => {
  assert.equal(plus19(1), 20);
});
