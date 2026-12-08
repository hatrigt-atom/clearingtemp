import { test } from "node:test";
import assert from "node:assert/strict";
import { toCsv } from "./csvExport.ts";

test("keeps the first data row", () => {
  assert.equal(toCsv(["a", "b"], [["1", "2"], ["3", "4"]]), "a,b\n1,2\n3,4");
});

test("doubles embedded quotes", () => {
  assert.equal(toCsv(["a"], [['say "hi"']]), 'a\n"say ""hi"""');
});

test("quotes cells containing newlines", () => {
  assert.equal(toCsv(["a"], [["x\ny"], ["x\r\ny"]]), 'a\n"x\ny"\n"x\r\ny"');
});
