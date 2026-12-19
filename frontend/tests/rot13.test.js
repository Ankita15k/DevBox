import test from "node:test";
import assert from "node:assert/strict";
import { rot13 } from "../src/tools/rot13-encoder-decoder/rot13.js";

test("rot13 encodes ASCII letters and keeps case", () => {
  assert.equal(rot13("Hello, World!"), "Uryyb, Jbeyq!");
  assert.equal(rot13("DevBox 2026"), "QriObk 2026");
});

test("rot13 leaves digits, punctuation, and non-ASCII characters unchanged", () => {
  assert.equal(rot13("1234 -_=+!? café 日本語"), "1234 -_=+!? pnsé 日本語");
});

test("rot13 is its own inverse", () => {
  const sample = "The quick brown fox jumps over the lazy dog. 0123456789";
  assert.equal(rot13(rot13(sample)), sample);
});

test("rot13 handles empty and nullish input", () => {
  assert.equal(rot13(""), "");
  assert.equal(rot13(null), "");
  assert.equal(rot13(undefined), "");
});
