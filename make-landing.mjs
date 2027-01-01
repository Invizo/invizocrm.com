// Writes the pages of landing/, one for each question people search for. Run `pnpm run pages` after a change and commit the result.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { changedOn } from "./dates.mjs";
import { page } from "./page.mjs";
import { DEMO, GITHUB, escape, street } from "./landing/kit.mjs";
import { landingPages as pages } from "./landing/pages.mjs";

const SITE = "https://invizocrm.com/";
/** The page above a page. /compare/ and /feeds/ hold no page of their own, the Caddyfile sends them to these two. */
const PARENTS = { compare: ["Comparisons", "/compare/open-source-real-estate-crms/"], feeds: ["Listing formats", "/docs/feeds.html"] };
const published = "2027-01-01";

// Two pages for one search would take readers from each other.
for (const key of ["path", "search", "title", "heading", "description"]) {
  const seen = new Map();
  for (const one of pages) {
    if (!one[key]) throw new Error(`${one.path ?? "A page"} has no ${key}.`);
    const same = one[key].toLowerCase();
    if (seen.has(same)) throw new Error(`${one.path} and ${seen.get(same)} have the same ${key}.`);
    seen.set(same, one.path);
  }
}
const byPath = new Map(pages.map((one) => [one.path, one]));
const button = ([words, to], first) => `<a class="button${first ? " first" : ""}" href="${to}"${/\.(blm|xml)$/.test(to) ? " download" : ""}>${words}</a>`;

for (const [number, one] of pages.entries()) {
  if (one.title.length + " - InvizoCRM".length > 62) throw new Error(`${one.path}: the title is too long for a result page.`);
  if (one.description.length > 160) throw new Error(`${one.path}: the description has ${one.description.length} characters, 160 fit.`);
  if (one.related.length < 2) throw new Error(`${one.path} needs two related pages.`);
  const html = one.proof + one.answer + one.small + one.body + one.end.text;
  for (const need of [DEMO, GITHUB]) if (!(html + [one.action, one.second, one.end.action, one.end.second].flat().join(" ")).includes(need)) throw new Error(`${one.path} has no link to ${need}.`);

  const parent = PARENTS[one.path.split("/")[0]];
  const way = [["Home", "/"], ...(parent && parent[1] !== `/${one.path}` ? [parent] : [])];
  const url = SITE + one.path;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": one.technical ? "TechArticle" : "WebPage",
        "@id": `${url}#page`,
        url,
        ...(one.technical ? { headline: one.heading } : { name: one.heading }),
        description: one.description,
        inLanguage: "en",
        datePublished: published,
        dateModified: "CHANGED",
        isPartOf: { "@type": "WebSite", "@id": `${SITE}#website`, name: "InvizoCRM", url: SITE },
        about: { "@type": "SoftwareApplication", "@id": `${SITE}#software`, name: "InvizoCRM", url: SITE },
        publisher: { "@type": "Organization", "@id": `${SITE}#publisher`, name: "Invizo", url: "https://invizo.io" },
        breadcrumb: { "@id": `${url}#path` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#path`,
        itemListElement: [...way, [one.short, `/${one.path}`]].map(([name, to], at) => ({ "@type": "ListItem", position: at + 1, name, item: new URL(to, SITE).href })),
      },
    ],
  };
  const related = one.related.map((path) => {
    const other = byPath.get(path);
    if (!other) throw new Error(`${one.path}: ${path} does not exist.`);
    return `<li><a href="/${other.path}">${escape(other.heading)}</a><p>${other.teaser}</p></li>`;
  });

  mkdirSync(`public/${one.path}`, { recursive: true });
  const made = page({
    path: one.path,
    title: one.title,
    description: one.description,
    styles: ["landing.css"],
    scripts: one.scripts ?? [],
    type: "article",
    color: "#cfe0e8",
    bar: "sky",
    data,
    main: `<main id="content">
<section class="answer sky">
<div class="wrap">
<div class="say">
<nav class="path" aria-label="You are here"><ol>${way.map(([name, to]) => `<li><a href="${to}">${name}</a></li>`).join("")}<li aria-current="page">${escape(one.short)}</li></ol></nav>
<h1>${escape(one.heading).replace(/\bopen-source\b/gi, '<span class="whole">$&</span>')}</h1>
<p class="lead">${one.answer}</p>
<p class="go">${button(one.action, true)}${button(one.second)}</p>
<p class="small">${one.small}</p>
</div>
<div class="proof">
${one.proof}
</div>
</div>
${street(number)}
</section>
${one.body}
<section class="end sky" aria-labelledby="end"><div class="wrap">
<div>
<h2 id="end">${one.end.title}</h2>
<p>${one.end.text}</p>
<p class="go">${button(one.end.action ?? one.action, true)}${button(one.end.second ?? one.second)}</p>
</div>
<nav aria-labelledby="related"><h3 id="related">Related pages</h3><ul>
${related.join("\n")}
</ul></nav>
</div></section>
</main>`,
  });
  writeFileSync(`public/${one.path}index.html`, made.replace('"dateModified": "CHANGED"', `"dateModified": "${changedOn(one.path, made)}"`));
}
for (const { path } of pages) if (!existsSync(`public/${path}index.html`)) throw new Error(`${path} was not written.`);
console.log(`${pages.length} landing pages written.`);
