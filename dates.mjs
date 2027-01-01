// The day on which the content of each page last changed, kept in dates.json for the sitemap and for search engines.
// Content is the title, the description and <main>. A new header, footer, menu or style does not make a page newer.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const FILE = "dates.json";
export const dates = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};

export const contentOf = (html) =>
  createHash("sha256")
    .update(
      [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/, /<main[\s\S]*<\/main>/]
        .map((pattern) => {
          const found = pattern.exec(html);
          if (!found) throw new Error(`A page has no ${pattern}`);
          return found[0];
        })
        .join("\n"),
    )
    .digest("hex")
    .slice(0, 16);

/** The day in UTC, such as 2027-01-01. A page with other content than last time gets the day of today. */
export const changedOn = (path, html) => {
  const content = contentOf(html);
  if (dates[`/${path}`]?.content !== content) {
    dates[`/${path}`] = { changed: new Date().toISOString().slice(0, 10), content };
    writeFileSync(FILE, `${JSON.stringify(dates, null, 1)}\n`);
  }
  return dates[`/${path}`].changed;
};
