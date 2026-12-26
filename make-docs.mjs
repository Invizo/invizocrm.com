// Writes public/docs/*.html and public/sitemap.xml from docs/*.md. Run `pnpm docs` after a change and commit both.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { marked } from "marked";

const GROUPS = [
  ["Start", ["index", "demo", "install", "first-steps"]],
  ["Assistant and chat", ["ai-assistant", "website-chat", "inbox", "help-center"]],
  ["Daily work", ["today-and-results", "people-records", "properties", "requests", "deals", "calendar"]],
  ["Messages", ["email", "whatsapp-sms", "automation"]],
  ["Bring in and send out", ["moving-in", "enquiries", "feeds"]],
  ["Team and tools", ["people-and-roles", "ai-apps", "api"]],
  ["Run it", ["put-it-online", "backup-and-update"]],
];
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const slug = (text) => text.toLowerCase().replace(/<[^>]+>|&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const pages = new Map();
for (const file of readdirSync("docs").filter((name) => name.endsWith(".md"))) {
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(`docs/${file}`, "utf8"));
  const meta = Object.fromEntries(head.split("\n").map((line) => [line.slice(0, line.indexOf(":")), line.slice(line.indexOf(":") + 1).trim()]));
  pages.set(file.slice(0, -3), { ...meta, body });
}
const order = GROUPS.flatMap(([, names]) => names);
for (const name of pages.keys()) if (!order.includes(name)) throw new Error(`docs/${name}.md is in no group.`);

const home = readFileSync("public/index.html", "utf8");
const mark = /<a class="name"[^>]*>(<svg[\s\S]*?<\/svg>)/.exec(home)[1];
const github = /<a class="icon"[\s\S]*?<\/a>/.exec(home)[0];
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
  const url = `https://invizocrm.com/docs/${name === "index" ? "" : `${name}.html`}`;
  writeFileSync(
    `public/docs/${name === "index" ? "index" : name}.html`,
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} - InvizoCRM</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${escape(title)} - InvizoCRM">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://invizocrm.com/pictures/today.webp">
<link rel="icon" href="../favicon.ico" sizes="32x32">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../site.css">
<link rel="stylesheet" href="../docs.css">
</head>
<body>
<a class="skip" href="#content">Skip to the content</a>
<div class="bar"><header class="wrap top">
    <a class="name" href="../">${mark}InvizoCRM</a>
    <nav aria-label="Main">
      <a href="../#features">Features</a>
      <a href="./"${name === "index" ? ' aria-current="page"' : ""}>Docs</a>
      ${github}
    </nav>
</header></div>
<div class="wrap docs">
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
</div>
</body>
</html>
`,
  );
}
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...order.map((name) => `docs/${name === "index" ? "" : `${name}.html`}`)]
    .map((path) => `<url><loc>https://invizocrm.com/${path}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
writeFileSync("public/robots.txt", "User-agent: *\nAllow: /\nSitemap: https://invizocrm.com/sitemap.xml\n");
console.log(`${order.length} pages written.`);
