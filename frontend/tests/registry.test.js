import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const toolsDir = path.resolve(import.meta.dirname, "../src/tools");

test("All 10 modular tool directories exist", () => {
  const expectedIds = [
    "json-formatter",
    "regex-tester",
    "jwt-decoder",
    "markdown-previewer",
    "color-palette-generator",
    "base64-encoder",
    "uuid-generator",
    "css-shadow-generator",
    "url-parser",
    "hash-generator",
  ];

  for (const id of expectedIds) {
    const entry = path.join(toolsDir, id, "index.jsx");
    assert.equal(fs.existsSync(entry), true, `Missing modular tool file: ${entry}`);
  }
});
