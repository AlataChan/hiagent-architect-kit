import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const testDir = path.dirname(fileURLToPath(import.meta.url));

test("release includes seven executed pressure-test records", () => {
  const fixtures = readdirSync(path.join(testDir, "fixtures")).filter((file) =>
    file.endsWith(".md"),
  );
  const report = readFileSync(
    path.join(testDir, "golden", "pressure-test-report.md"),
    "utf8",
  );

  assert.ok(fixtures.length >= 7, `expected >=7 fixtures, got ${fixtures.length}`);
  for (let index = 1; index <= 7; index += 1) {
    const id = `PT-${String(index).padStart(2, "0")}`;
    assert.match(report, new RegExp(`\\| ${id} \\|[^\\n]+\\| PASS \\|`));
  }
  assert.match(report, /isolated context/i);
  assert.match(report, /manual pressure test/i);
});
