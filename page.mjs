// The parts every page shares. The home page is written by hand; its header, footer and WhatsApp button are used everywhere.
import { readFileSync } from "node:fs";

const home = readFileSync("public/index.html", "utf8");
const part = (pattern) => {
  const found = pattern.exec(home);
  if (!found) throw new Error(`public/index.html has no ${pattern}`);
  return found[0];
};
const header = part(/<header class="wrap top">[\s\S]*?<\/header>/);
const footer = part(/<footer class="wrap">[\s\S]*?<\/footer>/);
export const whatsapp = part(/<aside aria-label="Chat with us">[\s\S]*?<\/aside>/);
export const whatsappLink = /href="([^"]+)"/.exec(whatsapp)[1];
export const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const icons = JSON.parse(readFileSync("icons/icons.json", "utf8"));
/** An icon from Lucide. It stands beside words that say the same, so a screen reader skips it. */
export const icon = (name, size = 24) => {
  if (!icons[name]) throw new Error(`icons/icons.json has no ${name}`);
  return `<svg class="line" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
};

/**
 * A whole page. `path` is its address without the domain, `section` the entry of the menu it belongs to. `data` is the
 * description for search engines, `scripts` the addresses of scripts, which the Caddyfile has to allow for this path.
 */
export const page = ({ path, title, description, section, styles = [], scripts = [], type = "website", color = "#ffffff", bar = "bar", data, main }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} - InvizoCRM</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="https://invizocrm.com/${path}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="InvizoCRM">
<meta property="og:title" content="${escape(title)} - InvizoCRM">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="https://invizocrm.com/${path}">
<meta property="og:image" content="https://invizocrm.com/pictures/today.webp">
<meta name="theme-color" content="${color}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/site.css">
${styles.map((name) => `<link rel="stylesheet" href="/${name}">\n`).join("")}${scripts.map((name) => `<script type="module" src="/${name}"></script>\n`).join("")}${
  data ? `<script type="application/ld+json">\n${JSON.stringify(data, null, 1).replace(/</g, "\\u003c")}\n</script>\n` : ""
}</head>
<body>
<a class="skip" href="#content">Skip to the content</a>
<div class="${bar}">${section ? header.replace(`href="/${section}"`, `href="/${section}" aria-current="page"`) : header}</div>
${main}
${footer}
${whatsapp}
</body>
</html>
`;
