// The text of public/llms.txt, a short guide to this site for AI assistants (https://llmstxt.org). It is put together from
// the finished pages, so it cannot say anything else than they do. Only the note on the earlier product stands here.
import { readFileSync } from "node:fs";

const SITE = "https://invizocrm.com/";
const SECTIONS = [
  ["Comparisons", "compare/"],
  ["Listing formats", "feeds/"],
  ["Documentation", "docs/"],
];
const LINKS = [
  ["Source code", "https://github.com/Invizo/invizocrm", "The program, its licence and the place to report a problem."],
  ["Release notes", "https://github.com/Invizo/invizocrm/blob/main/CHANGELOG.md", "What each version brings, and what is not tested yet."],
  ["Demo", "https://demo.invizocrm.com", "A private workspace with invented homes, deleted after a day. A script plays the AI there."],
];
const EARLIER =
  "InvizoCRM is not a Shopify app. An earlier product had the same name, a CRM for people who build Shopify apps. That product is now called [AppCycle](https://appcycle.app/). Older videos and profiles that describe InvizoCRM as a CRM for Shopify apps mean AppCycle.";

const pick = (html, pattern, path) => {
  const found = pattern.exec(html);
  if (!found) throw new Error(`/${path} has no ${pattern}`);
  return found[1];
};
const plain = (html) =>
  html
    .replace(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, to, words) => `[${words}](${new URL(to, SITE).href})`)
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** `paths` are the addresses of all pages without the domain, in the order of the sitemap. */
export const llms = (paths) => {
  const pages = paths.map((path) => {
    const html = readFileSync(`public/${path.endsWith(".html") ? path : `${path}index.html`}`, "utf8");
    const title = plain(pick(html, /<title>([^<]*) - InvizoCRM<\/title>/, path));
    const description = plain(pick(html, /<meta name="description" content="([^"]*)">/, path));
    return { path, html, description, line: `- [${title}](${SITE}${path}): ${description}` };
  });
  const home = pages.find(({ path }) => path === "");
  const questions = [...home.html.matchAll(/<summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map(([, question, answer]) => `- ${plain(question)} ${plain(answer)}`);
  if (!questions.length) throw new Error("The home page has no questions.");
  const list = (test) => pages.filter(({ path }) => test(path)).map(({ line }) => line);
  const sections = [
    ["Product", list((path) => !SECTIONS.some(([, start]) => path.startsWith(start)))],
    ...SECTIONS.map(([title, start]) => [title, list((path) => path.startsWith(start))]),
    ["Code and demo", LINKS.map(([title, to, text]) => `- [${title}](${to}): ${text}`)],
  ];
  return `# InvizoCRM\n\n> ${plain(pick(home.html, /<h1[^>]*>([\s\S]*?)<\/h1>/, ""))}. ${home.description}\n\n${EARLIER}\n\n${questions.join("\n")}\n\n${sections
    .map(([title, lines]) => `## ${title}\n\n${lines.join("\n")}\n`)
    .join("\n")}`;
};
