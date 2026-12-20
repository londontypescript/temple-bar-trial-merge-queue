import assert from "node:assert/strict";
import test from "node:test";

import { plus14 } from "./plus14.ts";

void test("plus14", () => {
  assert.equal(plus14(1), 15);
});
