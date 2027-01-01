import { readFileSync } from "node:fs";
import { CODES, TYPES } from "../public/feeds/rightmove-blm/blm.js";
import { DEMO, GITHUB, c, code, escape, figure, part, table } from "./kit.mjs";

const list = (entries) => entries.map(([number, word]) => `<li><strong>${number}</strong> ${escape(word)}</li>`).join("");
const codes = (name) => `<div><h3>${c(name)}</h3><ul>${list([...CODES[name]])}</ul></div>`;
const fields = (label, rows) => table(label, ["Field", "What it holds", "Example"], rows.map(([name, text, example]) => [c(name), text, example ? c(example) : "Empty"]), { plain: true });

export default ({ say, cite, sources }) => ({
  path: "feeds/rightmove-blm/",
  search: "rightmove blm file format",
  short: "Rightmove BLM",
  technical: true,
  scripts: ["feeds/rightmove-blm/check.js"],
  title: "Rightmove BLM File Format with Free Checker",
  description: "BLM files explained field by field, with every code number, a sample file to download and a free checker that runs in your browser and uploads nothing.",
  heading: "The Rightmove BLM file format, with a free checker",
  teaser: "Every field and code number, a sample file, and a checker in your browser.",
  answer:
    "A BLM file is plain text that passes homes from estate agency software to a portal or website. It has a header, a list of field names, and one record per home, with ^ after each field and ~ after each home.",
  action: ["Check a BLM file", "#check"],
  second: ["Download a sample", "/feeds/rightmove-blm/sample.blm"],
  small: "The checker is free. Your file stays on your computer.",
  proof: `<p class="title">sample.blm, shortened</p>
${code(
  "A shortened BLM file with one home",
  `#HEADER#
Version : 3
EOF : '^'
EOR : '~'

#DEFINITION#
AGENT_REF^ADDRESS_2^TOWN^STATUS_ID^BEDROOMS^
PRICE^TRANS_TYPE_ID^MEDIA_IMAGE_00^~

#DATA#
1001_RIV001^Harbour Street^Riverton^0^3^
465000^1^1001_RIV001_IMG_00.jpg^~

#END#`,
)}`,
  body: [
    `<section class="part wide check" aria-labelledby="check"><div class="wrap">
<h2 id="check">Check your BLM file</h2>
<div class="text">
<p>Choose a file or paste its text. The check runs in this browser tab. This page is not allowed to send anything anywhere, and your browser enforces that.</p>
<noscript><p class="notice">The checker needs JavaScript, which is turned off here. The field list below works without it.</p></noscript>
<form id="checker" hidden>
<div class="drop">
<label class="button first" for="file">Choose a file</label><input id="file" type="file" accept=".blm,.txt,text/plain">
<button class="button" type="button" id="example">Use the sample file</button>
<p>or drop it here</p>
</div>
<label for="paste">Or paste the text of the file</label>
<textarea id="paste" rows="6" spellcheck="false" autocomplete="off" placeholder="#HEADER#"></textarea>
<button class="button" type="submit">Check this text</button>
</form>
<div id="result" role="status" tabindex="-1"></div>
<template id="sample">${escape(readFileSync("public/feeds/rightmove-blm/sample.blm", "utf8"))}</template>
<p class="small">The rules follow the public specification by ${cite("estatesIt", "Estates IT")}, ${say("blm.spec")}. Each portal has the last word on what it accepts.</p>
</div>
</div></section>`,
    part(
      "build",
      "How a BLM file is built",
      `<p>Four markers, each alone on its line and always in this order:</p>
<ol>
<li>${c("#HEADER#")} names the version and the two separators. ${c("EOF")} ends a field, usually ${c("'^'")}. ${c("EOR")} ends a home, usually ${c("'~'")}. Some files use ${c("'|'")}. Property Count and Generated Date are common extras.</li>
<li>${c("#DEFINITION#")} lists the names of the fields once, each followed by the field separator, and ends with the home separator. All MEDIA fields come last.</li>
<li>${c("#DATA#")} has one record for each home, with its values in the same order. An empty value keeps its separator.</li>
<li>${c("#END#")} closes the file. Without it, a reader has to assume that the file broke off on the way.</li>
</ol>
<p>Neither separator may appear inside a text. Photos are not in the file. It names them, and they travel beside it, usually in the same ZIP file or folder.</p>`,
    ),
    part(
      "fields",
      "The fields",
      `<h3>Which home it is</h3>
${fields("Fields that name the home", [
  ["AGENT_REF", "Your reference, unique and never used again. Up to 20 characters", "1001_RIV001"],
  ["BRANCH_ID", "The branch number that the portal gave you", "1001"],
  ["ADDRESS_1", "House name or number", "14"],
  ["ADDRESS_2", "Street. ADDRESS_3 and ADDRESS_4 hold the area", "Harbour Street"],
  ["TOWN", "Town", "Riverton"],
  ["POSTCODE1", "First half of the postcode. POSTCODE2 holds the second", "ZZ99"],
  ["DISPLAY_ADDRESS", "The address that visitors see", "Harbour Street, Riverton"],
  ["PUBLISHED_FLAG", "1 shows the home, 0 hides it", "1"],
  ["CREATE_DATE", "Date and time. UPDATE_DATE for the last change", "2026-12-01 09:00:00"],
])}
<h3>What it costs and where the sale stands</h3>
${fields("Fields about price and status", [
  ["TRANS_TYPE_ID", "1 for a sale, 2 for a letting", "1"],
  ["STATUS_ID", "Available, under offer, sold subject to contract, let agreed", "0"],
  ["PRICE", "A plain number without currency and commas", "465000"],
  ["PRICE_QUALIFIER", "Guide price, offers over and so on", "2"],
  ["TENURE_TYPE_ID", "Freehold, leasehold and so on", "1"],
  ["LET_RENT_FREQUENCY", "What period the rent is for", "1"],
  ["LET_DATE_AVAILABLE", "When the home is free", "2027-02-01 00:00:00"],
  ["LET_FURN_ID", "Furnished or not", "2"],
  ["LET_BOND", "Deposit", "1440"],
])}
<h3>What it is like</h3>
${fields("Fields that describe the home", [
  ["PROP_SUB_ID", "The type of home, as a number", "3"],
  ["BEDROOMS", "A whole number. BATHROOMS and LIVING_ROOMS as well", "3"],
  ["SUMMARY", "Short text without HTML", "Semi-detached house with garage"],
  ["DESCRIPTION", "Long text. Bold, italics, underline, paragraphs and breaks are allowed", "<p>A quiet street.</p>"],
  ["FEATURE1", "One selling point of up to 60 characters. Up to FEATURE10", "Garden facing south"],
  ["MIN_SIZE_ENTERED", "Size, with MAX_SIZE_ENTERED for a range", "950"],
  ["AREA_SIZE_UNIT_ID", "The unit of that size", "1"],
  ["NEW_HOME_FLAG", "Y for a new home, otherwise N", "N"],
])}
<h3>Pictures and documents</h3>
${fields("Fields for pictures and documents", [
  ["MEDIA_IMAGE_00", "File name of the main photo. Up to MEDIA_IMAGE_59", "1001_RIV001_IMG_00.jpg"],
  ["MEDIA_IMAGE_TEXT_00", "Its caption, up to 20 characters", "Front"],
  ["MEDIA_IMAGE_60", "The graph of the energy certificate", "1001_RIV001_IMG_60.png"],
  ["MEDIA_FLOOR_PLAN_00", "File name of a floor plan", "1001_RIV001_FLP_00.jpg"],
  ["MEDIA_DOCUMENT_00", "Web address of the particulars as a PDF", "https://example.com/1001.pdf"],
  ["MEDIA_VIRTUAL_TOUR_00", "Web address of a virtual tour", "https://example.com/tour"],
])}
<p>Leave out what you do not use, as long as the definition and every record agree. A reader can do little with a home that lacks ${c("AGENT_REF")}, ${c("STATUS_ID")}, ${c("TRANS_TYPE_ID")} or ${c("PRICE")}.</p>`,
    ),
    part(
      "codes",
      "What the numbers mean",
      `<div class="codes">
${["STATUS_ID", "LET_FURN_ID", "PRICE_QUALIFIER", "LET_RENT_FREQUENCY", "TENURE_TYPE_ID", "AREA_SIZE_UNIT_ID"].map(codes).join("\n")}
</div>
<h3>${c("PROP_SUB_ID")}</h3>
<p>The usual list of home types is from 2008. Portals have added numbers since, so ask for their current list.</p>
<details><summary>All ${TYPES.size} types from that list</summary>
<ul class="columns">${list([...TYPES])}</ul></details>`,
      { wide: true },
    ),
    part(
      "faults",
      "What usually goes wrong",
      `<ul>
<li><strong>A record has one field too many or too few.</strong> Most often a text contains ${c("^")} or ${c("~")}, or a field was added to the records and forgotten in the definition.</li>
<li><strong>Curly quotes in the header.</strong> An editor turned ${c("'^'")} into ${c("‘^’")}, and the reader no longer knows the separator.</li>
<li><strong>A weekly rent is read as a monthly one.</strong> ${c("LET_RENT_FREQUENCY")} is empty or missing.</li>
<li><strong>£ arrives as Â£.</strong> The file was written in UTF-8 and read as Windows-1252, or the other way round.</li>
<li><strong>The price is refused.</strong> It says ${c("£465,000")} where the format wants ${c("465000")}.</li>
<li><strong>Every home disappears.</strong> The file broke off or is empty, and the reader withdrew every home that was missing. A careful reader checks for ${c("#END#")} and stops.</li>
</ul>
<p>The checker above finds all of these.</p>`,
    ),
    part(
      "today",
      "Does Rightmove still use BLM?",
      `<p>Rightmove's page for software providers does not mention it. It describes a ${say("rightmove.api")} for UK sales and lettings, and ${say("rightmove.newhomes")}. Webdadi, which builds websites for agents, writes that BLM files mirror “${say("blm.old")}”.</p>
<p>Other programs still use it: agency software writes BLM files, and websites read them. So ask the receiver which version they expect, and send a small file first.</p>
${sources()}`,
    ),
    part(
      "invizocrm",
      "Read BLM files into a CRM",
      `<p>InvizoCRM, our free and open-source real estate CRM, reads BLM files that you upload, that lie at a web address, or that another system puts on an SFTP server. This is the sample file from this page:</p>
${figure(
  "pages/feed-blm",
  "InvizoCRM shows the three homes of the sample file before it adds them. The first is open: 14 Harbour Street, Riverton, a house for 465000 pounds with three bedrooms and three photos",
  "You see the first ten homes as they were understood. Nothing is added until you choose Start importing. A weekly, quarterly or yearly rent is turned into a monthly one.",
)}
<p>It reads BLM and does not write it: outgoing feeds use RESO names, XML, CSV or JSON. The reader was tried with files made for that purpose, not yet with a real file of a provider. <a href="/docs/feeds.html">How feeds work</a></p>`,
    ),
  ].join("\n"),
  end: {
    title: "Keep your homes in software you own",
    text: `InvizoCRM is free and runs on your own server. The <a href="${DEMO}">demo</a> shows the CRM with invented homes. For feeds you need your own installation.`,
    action: ["Install it in four steps", "/install/"],
    second: ["Get it from GitHub", GITHUB],
  },
  related: ["open-source-estate-agent-software/", "feeds/kyero-xml/"],
});
