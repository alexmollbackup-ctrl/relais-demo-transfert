import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../lib/greeting.js";

test("greeting names the visitor", () => {
  assert.equal(greeting("Alex"), "Bonjour, Alex ! Ce site est toujours en ligne.");
});
