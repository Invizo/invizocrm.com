import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { llms } from "../llms.mjs";

const text = readFileSync("public/llms.txt", "utf8");
const paths = [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/invizocrm\.com\/([^<]*)<\/loc>/g)].map(([, path]) => path);

test("llms.txt says what the pages say today", () => {
  assert.equal(text, llms(paths), 'A page was changed without "pnpm run pages"');
});

test("llms.txt has every page of the sitemap once", () => {
  const listed = [...text.matchAll(/^- \[[^\]]+\]\(https:\/\/invizocrm\.com\/([^)]*)\): ./gm)].map(([, path]) => path);
  assert.deepEqual(listed.sort(), paths.sort());
});

test("llms.txt is plain text, without tags or codes of HTML", () => {
  assert.doesNotMatch(text, /<[a-z/]|&[a-z]+;|undefined/);
});
