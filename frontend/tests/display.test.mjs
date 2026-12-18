import test from "node:test";
import assert from "node:assert/strict";
import { matches, dollars } from "../src/lib/display.mjs";
test("filter ignores case and dollars preserve cents", () => {
  assert.ok(matches({ title: "Sample" }, "SAMP"));
  assert.equal(dollars(123), "$1.23");
});
