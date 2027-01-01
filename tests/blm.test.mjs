import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { checkBlm } from "../public/feeds/rightmove-blm/blm.js";

const sample = readFileSync("public/feeds/rightmove-blm/sample.blm", "utf8");
const all = (list) => list.map(({ where, text }) => `${where}: ${text}`).join("\n");
const faults = (text) => all(checkBlm(text).faults);
const hints = (text) => all(checkBlm(text).hints);
const FIELDS = ["AGENT_REF", "STATUS_ID", "TRANS_TYPE_ID", "PRICE", "LET_RENT_FREQUENCY", "SUMMARY", "UPDATE_DATE"];
const file = (homes, { eof = "^", eor = "~", fields = FIELDS } = {}) =>
  [
    `#HEADER#\nVersion : 3\nEOF : '${eof}'\nEOR : '${eor}'\n\n#DEFINITION#\n${fields.join(eof)}${eof}${eor}\n\n#DATA#`,
    ...homes.map((home) => `${home.join(eof)}${eof}${eor}`),
    "#END#\n",
  ].join("\n");
const good = ["A1", "0", "1", "250000", "", "Bright", "2027-01-01 10:00:00"];
const but = (place, value) => good.map((old, at) => (at === place ? value : old));

test("the sample file has no faults and no hints", () => {
  const { faults, hints, facts } = checkBlm(sample);
  assert.deepEqual([faults, hints], [[], []]);
  assert.deepEqual([facts.properties, facts.fields, facts.sales, facts.lettings], [3, 35, 2, 1]);
});

test("line ends of Windows and a mark at the start do not matter", () => {
  assert.deepEqual(checkBlm(`\uFEFF${sample.replace(/\n/g, "\r\n")}`).faults, []);
});

test("other separators are taken from the header", () => {
  const { faults, facts } = checkBlm(file([good], { eof: "|", eor: "¬" }));
  assert.deepEqual([faults, facts.eof, facts.eor, facts.properties], [[], "|", "¬", 1]);
});

test("a file without the separator before the end of a line is read, with a hint", () => {
  const text = file([good]).replaceAll("^~", "~");
  assert.equal(faults(text), "");
  assert.match(hints(text), /ends the last field/);
});

test("a file that breaks off is named", () => {
  assert.match(faults(sample.slice(0, -60)), /#END# is missing/);
  assert.match(faults(sample.slice(0, -60)), /last property does not end/);
});

test("sections that are missing, in the wrong order or written differently", () => {
  assert.match(faults(sample.replace("#DEFINITION#\n", "")), /#DEFINITION# is missing/);
  assert.match(faults(sample.replace("#DATA#", "#data#")), /#DATA# has to stand alone/);
  assert.match(faults("#DATA#\n#DEFINITION#\n#HEADER#\n#END#"), /order/);
});

test("separators that are missing, in curly quotes or the same", () => {
  assert.match(faults(sample.replace("EOR : '~'\n", "")), /EOR is missing/);
  assert.match(faults(sample.replace("'^'", "‘^’")), /EOF stands in the wrong quotes/);
  assert.match(faults(file([good]).replace("'~'", "'^'")), /same character/);
});

test("a line with a missing field names the property, its reference and both numbers", () => {
  const text = file([good, but(0, "A2"), ["A3", "0", "1"]]);
  assert.equal(faults(text).split(". ")[0], "Property 3, A3: 3 fields instead of 7");
  // One field too few is the usual case, and with an empty last field the easiest to overlook.
  assert.match(faults(file([good.slice(0, 6)])), /6 fields instead of 7/);
  assert.match(faults(file([[...good, ""]])), /8 fields instead of 7/);
});

test("unknown codes name the field, the value and what is allowed", () => {
  assert.match(faults(file([but(1, "9")])), /Property 1, A1: STATUS_ID is "9". Allowed: 0 available, 1 sold subject/);
  assert.match(faults(file([but(2, "")])), /TRANS_TYPE_ID is empty/);
  assert.equal(faults(file([but(1, "6")])), "");
  assert.match(hints(file([but(1, "6")])), /not part of the usual list/);
});

test("prices, dates and doubles", () => {
  assert.match(faults(file([but(3, "£250,000")])), /PRICE is "£250,000"/);
  assert.match(faults(file([but(6, "31/01/2027")])), /UPDATE_DATE is "31\/01\/2027"/);
  assert.match(faults(file([but(6, "2027-02-30 10:00:00")])), /UPDATE_DATE/);
  assert.match(faults(file([good, good])), /Property 2, A1: The reference stands at property 1 already/);
});

test("a rent without a period and a text that is too long are only hints", () => {
  const text = file([but(2, "2").with(5, "x".repeat(301))]);
  assert.equal(faults(text), "");
  assert.match(hints(text), /weekly rent from a monthly one/);
  assert.match(hints(text), /SUMMARY has 301 characters/);
});

test("fields that are needed, unknown or twice", () => {
  const without = FIELDS.filter((name) => name !== "PRICE");
  assert.match(faults(file([good.toSpliced(3, 1)], { fields: without })), /PRICE is missing/);
  assert.match(hints(file([[...good, "x"]], { fields: [...FIELDS, "COLOUR"] })), /Not in the public list of fields: COLOUR/);
  assert.match(faults(file([[...good, "1"]], { fields: [...FIELDS, "PRICE"] })), /PRICE stands in the list more than once/);
});

test("something else than a BLM file", () => {
  assert.match(faults("   \n"), /empty/);
  assert.match(faults("<?xml version='1.0'?><root/>"), /not a BLM file.*this one with "<\?xml/);
  assert.match(faults("\u0089PNG\u0000\u0000\u0000"), /not a BLM file\. One starts with the line #HEADER#\.$/);
});
