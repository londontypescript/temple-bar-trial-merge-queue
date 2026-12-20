import assert from "node:assert/strict";
import test from "node:test";

import { plus25 } from "./plus25.ts";

void test("plus25", () => {
  assert.equal(plus25(1), 26);
});
