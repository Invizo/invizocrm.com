import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { contentOf, dates } from "../dates.mjs";

test("the sitemap has the day of the last change of every page", () => {
  const entries = [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<url><loc>https:\/\/invizocrm\.com(\/[^<]*)<\/loc><lastmod>([^<]*)<\/lastmod><\/url>/g)];
  assert.deepEqual(entries.map(([, path]) => path).sort(), Object.keys(dates).sort());
  for (const [, path, day] of entries) {
    const html = readFileSync(`public${path.endsWith(".html") ? path : `${path}index.html`}`, "utf8");
    assert.equal(contentOf(html), dates[path].content, `${path} was changed without "pnpm run pages"`);
    assert.equal(day, dates[path].changed);
    assert.match(day, /^20\d\d-[01]\d-[0-3]\d$/);
    assert.ok(day <= new Date().toISOString().slice(0, 10), `${path} has a day in the future`);
  }
});
