// What the pages below landing/ are built from.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { escape } from "../page.mjs";

export { escape };
export const GITHUB = "https://github.com/Invizo/invizocrm";
export const SITE_CODE = "https://github.com/Invizo/invizocrm.com";
export const DEMO = "https://demo.invizocrm.com";

/** Commands or a file. It can be scrolled with the keyboard, so it needs a name. */
export const code = (label, text) => `<pre tabindex="0" role="region" aria-label="${escape(label)}"><code>${escape(text.trim())}</code></pre>`;
/** Names of fields, commands and files inside a sentence. */
export const c = (text) => `<code>${escape(text)}</code>`;

/** `rows` hold HTML. The first cell of a row is its name. A phone shows each row as a block, with the head of the column beside each cell. A `narrow` table stays a table there, and `plain` leaves the heads out. */
export const table = (label, head, rows, { narrow = false, plain = false } = {}) =>
  `<div class="table${narrow ? "" : " roomy"}${plain ? " plain" : ""}" tabindex="0" role="region" aria-label="${escape(label)}"><table role="table">
<thead role="rowgroup"><tr role="row">${head.map((cell) => `<th role="columnheader" scope="col">${cell}</th>`).join("")}</tr></thead>
<tbody role="rowgroup">
${rows
  .map((row) => {
    if (row.length !== head.length) throw new Error(`${label}: a row has ${row.length} cells instead of ${head.length}: ${row[0]}`);
    return `<tr role="row"><th role="rowheader" scope="row">${row[0]}</th>${row.slice(1).map((cell, at) => `<td role="cell" data-head="${escape(head[at + 1])}"><div>${cell === "Not named" ? `<span class="whole">${cell}</span>` : cell}</div></td>`).join("")}</tr>`;
  })
  .join("\n")}
</tbody></table></div>`;

/** Two columns without a head, for facts in the window. */
export const facts = (rows) => `<dl class="facts">${rows.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>`;

/** Words and what they mean here. */
export const pairs = (rows) => `<dl class="pairs">${rows.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("\n")}</dl>`;

const sizes = new Map();
const sizeOf = (path) => {
  if (!sizes.has(path)) {
    const found = /pixelWidth: (\d+)[\s\S]*pixelHeight: (\d+)/.exec(execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", `public${path}`], { encoding: "utf8" }));
    sizes.set(path, `width="${found[1]}" height="${found[2]}"`);
  }
  return sizes.get(path);
};
/** A picture of the running product. `name` is its path below pictures/, without the ending. */
export const picture = (name, alt, { now = false } = {}) => {
  const path = `/pictures/${name}.webp`;
  const phone = `/pictures/${name}-phone.webp`;
  return `<picture>${existsSync(`public${phone}`) ? `<source media="(max-width: 640px)" srcset="${phone}" ${sizeOf(phone)}>` : ""}<img src="${path}" ${sizeOf(path)} alt="${escape(alt)}"${now ? "" : ' loading="lazy"'}></picture>`;
};
export const figure = (name, alt, words) => `<figure class="shot">${picture(name, alt)}<figcaption>${words}</figcaption></figure>`;

/** A part of a page: its heading on the left, the rest on the right. `wide` puts the heading on top. `band` makes the ground white, which every part with a picture gets. */
export const part = (id, heading, html, { wide = false, band = html.includes('class="shot"') } = {}) =>
  `<section class="part${wide ? " wide" : ""}${band ? " band" : ""}" aria-labelledby="${id}"><div class="wrap">
<h2 id="${id}">${heading}</h2>
<div class="text">
${html}
</div>
</div></section>`;

// The street. Each page gets its own row of houses, drawn from the same few shapes as the one on the home page.
const GROUND = 22;
const HEIGHT = 190;
const floor = HEIGHT - GROUND;
const box = (kind, x, y, width, height) => `<path class="${kind}" d="M${x} ${y}h${width}v${height}h-${width}z"/>`;
const window = (x, y, lit) => box("frame", x, y, 26, 30) + box(lit ? "lit" : "pane", x + 3, y + 3, 20, 24);
const SHAPES = {
  block: (x, color, floors = 3, columns = 3) => {
    const width = columns * 46 + 18;
    const top = floor - floors * 42 - 18;
    let drawn = box(color, x, top, width, floor - top) + box("roof", x - 6, top - 9, width + 12, 9);
    for (let row = 0; row < floors; row += 1) for (let column = 0; column < columns; column += 1) drawn += window(x + 19 + column * 46, top + 14 + row * 42, (row + column) % 3 === 0);
    return [drawn, width];
  },
  house: (x, color) => [
    box("roof", x + 122, floor - 138, 14, 40) +
      `<path class="roof" d="M${x - 12} ${floor - 84} ${x + 84} ${floor - 144}l96 60z"/>` +
      box(color, x, floor - 84, 168, 84) +
      window(x + 20, floor - 62, true) +
      window(x + 122, floor - 62, false) +
      box("door", x + 70, floor - 56, 28, 56),
    168,
  ],
  pair: (x, color, other) => [
    [color, other]
      .map(
        (one, at) =>
          box(one, x + at * 92, floor - 120, 92, 120) +
          `<path class="roof" d="M${x + at * 92} ${floor - 120}l46 -36 46 36z"/>` +
          window(x + at * 92 + 14, floor - 106, at === 0) +
          window(x + at * 92 + 54, floor - 106, false) +
          window(x + at * 92 + 14, floor - 58, false) +
          box("door", x + at * 92 + 56, floor - 54, 24, 54),
      )
      .join(""),
    184,
  ],
  tree: (x) => [box("trunk", x + 26, floor - 40, 6, 40) + `<circle class="leaf" cx="${x + 29}" cy="${floor - 54}" r="28"/>`, 58],
};
const ROW = [
  ["house", "cream"], ["tree"], ["block", "clay", 3, 3], ["pair", "sand", "sage"], ["tree"], ["house", "sand"], ["block", "sage", 2, 4], ["tree"],
  ["pair", "clay", "cream"], ["block", "sand", 3, 2], ["house", "sage"], ["tree"], ["block", "cream", 2, 3], ["pair", "sage", "clay"],
];
export const street = (number) => {
  const first = (number * 5) % ROW.length;
  let x = -40;
  let drawn = "";
  for (let at = 0; x < 2600; at += 1) {
    const [shape, ...rest] = ROW[(first + at) % ROW.length];
    const [one, width] = SHAPES[shape](x, ...rest);
    drawn += one;
    x += width + 26;
  }
  return `<svg class="street" viewBox="0 0 2600 ${HEIGHT}" preserveAspectRatio="xMinYMax slice" aria-hidden="true" focusable="false">${drawn}${box("ground", -60, floor, 2760, GROUND)}</svg>`;
};
