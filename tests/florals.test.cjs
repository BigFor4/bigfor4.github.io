const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { createHash } = require("node:crypto");

test("each new section uses a distinct transparent botanical image in both palettes", () => {
  const root = join(__dirname, "..");
  const css = readFileSync(join(root, "florals.css"), "utf8");
  const html = readFileSync(join(root, "index.html"), "utf8");
  const sections = ["opening", "hero", "calendar", "countdown", "map", "family", "quote", "finale", "gift"];
  const hashes = new Set();
  for (const section of sections) {
    assert.equal((html.match(new RegExp("section-flower--" + section + "\\b", "g")) || []).length, 1);
    const files = [...css.matchAll(new RegExp("--flower-" + section + ': url\\("\\./(source/florals/[^"]+)"\\)', "g"))];
    assert.equal(files.length, 2);
    for (const [i, file] of files.entries()) {
      assert.ok(file[1].includes(i === 0 ? "sage-" : "red-"));
      const png = readFileSync(join(root, file[1]));
      assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
      assert.equal(png[25], 6, "PNG preserves an RGBA alpha channel");
      const hash = createHash("sha256").update(png).digest("hex");
      assert.ok(!hashes.has(hash), "No ornamental image is reused");
      hashes.add(hash);
    }
  }
  assert.equal(hashes.size, 18);
});
