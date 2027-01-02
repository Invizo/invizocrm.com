// Writes public/docs/*.html from docs/*.md, then public/sitemap.xml and public/llms.txt from all pages. Run `pnpm run pages` after a change and commit the result.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { marked } from "marked";
import { changedOn } from "./dates.mjs";
import { escape, page } from "./page.mjs";
import { landingPages } from "./landing/pages.mjs";
import { llms } from "./llms.mjs";

const GROUPS = [
  ["Start", ["index", "demo", "install", "first-steps"]],
  ["Assistant and chat", ["ai-assistant", "website-chat", "inbox", "help-center"]],
  ["Daily work", ["today-and-results", "people-records", "properties", "requests", "deals", "calendar"]],
  ["Messages", ["email", "whatsapp-sms", "automation"]],
  ["Bring in and send out", ["moving-in", "enquiries", "feeds"]],
  ["Team and tools", ["people-and-roles", "ai-apps", "api"]],
  ["Run it", ["put-it-online", "backup-and-update"]],
];
const slug = (text) => text.toLowerCase().replace(/<[^>]+>|&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const pages = new Map();
for (const file of readdirSync("docs").filter((name) => name.endsWith(".md"))) {
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(`docs/${file}`, "utf8"));
  const meta = Object.fromEntries(head.split("\n").map((line) => [line.slice(0, line.indexOf(":")), line.slice(line.indexOf(":") + 1).trim()]));
  pages.set(file.slice(0, -3), { ...meta, body });
}
const order = GROUPS.flatMap(([, names]) => names);
for (const name of pages.keys()) if (!order.includes(name)) throw new Error(`docs/${name}.md is in no group.`);

const address = (name) => (name === "index" ? "./" : `${name}.html`);

const menu = (current) =>
  GROUPS.map(
    ([title, names]) =>
      `<li><strong>${title}</strong><ul>${names
        .map((name) => `<li><a href="${address(name)}"${name === current ? ' aria-current="page"' : ""}>${escape(pages.get(name).title)}</a></li>`)
        .join("")}</ul></li>`,
  ).join("\n");

rmSync("public/docs", { recursive: true, force: true });
mkdirSync("public/docs", { recursive: true });
for (const [at, name] of order.entries()) {
  const { title, description, body } = pages.get(name);
  const heads = [];
  let html = marked.parse(body);
  html = html
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, text) => {
      const id = slug(text);
      heads.push([id, text]);
      return `<h2 id="${id}">${text}</h2>`;
    })
    .replace(/<table>/g, '<div class="table" tabindex="0" role="region" aria-label="Table"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<pre>/g, '<pre tabindex="0">');
  for (const [, to] of html.matchAll(/href="([a-z-]+)\.html"/g)) if (!pages.has(to)) throw new Error(`${name}: ${to} does not exist.`);
  const before = order[at - 1];
  const after = order[at + 1];
  writeFileSync(
    `public/docs/${name === "index" ? "index" : name}.html`,
    page({
      path: `docs/${name === "index" ? "" : `${name}.html`}`,
      title,
      description,
      section: "docs/",
      styles: ["docs.css"],
      type: "article",
      main: `<div class="wrap docs">
<details class="menu"><summary>All pages</summary><nav aria-label="All pages"><ul>
${menu(name)}
</ul></nav></details>
<nav class="side" aria-label="Documentation"><ul>
${menu(name)}
</ul></nav>
<main id="content">
<h1>${escape(title)}</h1>
<p class="lead">${escape(description)}</p>
${heads.length > 2 ? `<nav class="here" aria-label="On this page"><p>On this page</p><ul>${heads.map(([id, text]) => `<li><a href="#${id}">${text}</a></li>`).join("")}</ul></nav>` : ""}
${html}
<nav class="next" aria-label="Previous and next page">
${before ? `<a href="${address(before)}"><span>Before</span>${escape(pages.get(before).title)}</a>` : "<span></span>"}
${after ? `<a href="${address(after)}"><span>Next</span>${escape(pages.get(after).title)}</a>` : ""}
</nav>
<p class="small"><a href="https://github.com/Invizo/invizocrm.com/edit/main/docs/${name}.md">Improve this page</a></p>
</main>
</div>`,
    }),
  );
}
const paths = ["", "features/", "install/", "contact/", ...landingPages.map((one) => one.path), ...order.map((name) => `docs/${name === "index" ? "" : `${name}.html`}`)];
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((path) => `<url><loc>https://invizocrm.com/${path}</loc><lastmod>${changedOn(path, readFileSync(`public/${path.endsWith(".html") ? path : `${path}index.html`}`, "utf8"))}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
writeFileSync("public/llms.txt", llms(paths));
writeFileSync("public/robots.txt", "User-agent: *\nAllow: /\nSitemap: https://invizocrm.com/sitemap.xml\n");
console.log(`${order.length} pages written.`);
