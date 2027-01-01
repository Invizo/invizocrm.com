// Checks the text of a BLM file (Rightmove format, version 3). Runs in the browser and in Node, and asks nobody.
// The rules follow the public specification "Rightmove V3R5 compatible" by Estates IT, version 7.0 of August 2019.

const list = (text) => new Map(text.split("|").map((pair) => [pair.slice(0, pair.indexOf(" ")), pair.slice(pair.indexOf(" ") + 1)]));

export const CODES = {
  STATUS_ID: list("0 Available|1 Sold subject to contract|2 Sold subject to contract (Scotland)|3 Under offer|4 Reserved|5 Let agreed"),
  TRANS_TYPE_ID: list("1 Sale|2 Letting"),
  PRICE_QUALIFIER: list(
    "0 Default|1 Price on application|2 Guide price|3 Fixed price|4 Offers in excess of|5 Offers in the region of|6 Sale by tender|7 From|9 Shared ownership|10 Offers over|11 Part buy, part rent|12 Shared equity",
  ),
  LET_RENT_FREQUENCY: list("0 Weekly|1 Monthly|2 Quarterly|3 Yearly|5 Per person per week"),
  LET_TYPE_ID: list("0 Not specified|1 Long term|2 Short term|3 Student|4 Commercial"),
  LET_FURN_ID: list("0 Furnished|1 Part furnished|2 Unfurnished|3 Not specified|4 Furnished or unfurnished"),
  TENURE_TYPE_ID: list("1 Freehold|2 Leasehold|3 Feudal|4 Commonhold|5 Share of freehold"),
  PUBLISHED_FLAG: list("0 Hidden|1 Visible"),
  AREA_SIZE_UNIT_ID: list("1 Square feet|2 Square metres|3 Acres|4 Hectares"),
};

/** From Rightmove's list of 2008. Later lists know more, so a number that is not here is only worth a look. */
export const TYPES = list(
  "0 Not specified|1 Terraced|2 End of terrace|3 Semi-detached|4 Detached|5 Mews|6 Cluster house|7 Ground flat|8 Flat|9 Studio|10 Ground maisonette|11 Maisonette|12 Bungalow|13 Terraced bungalow|14 Semi-detached bungalow|15 Detached bungalow|16 Mobile home|17 Hotel|18 Guest house|19 Commercial property|20 Land|21 Link detached house|22 Town house|23 Cottage|24 Chalet|26 House|27 Villa|28 Apartment|29 Penthouse|30 Finca|43 Barn conversion|44 Serviced apartments|45 Parking|46 Sheltered housing|47 Retirement property|48 House share|49 Flat share|50 Park home|51 Garages|52 Farm house|53 Equestrian|56 Duplex|59 Triplex|62 Longere|65 Gite|68 Barn|71 Trulli|74 Mill|77 Ruins|80 Restaurant|83 Cafe|86 Mill|89 Trulli|92 Castle|95 Village house|101 Cave house|104 Cortijo|107 Farm land|110 Plot|113 Country house|116 Stone house|117 Caravan|118 Lodge|119 Log cabin|120 Manor house|121 Stately home|125 Off-plan|128 Semi-detached villa|131 Detached villa|134 Bar|137 Shop|140 Riad|141 House boat|142 Hotel room",
);

const LONGEST = {
  ...{ AGENT_REF: 20, ADDRESS_1: 60, ADDRESS_2: 60, ADDRESS_3: 60, ADDRESS_4: 60, TOWN: 60, POSTCODE1: 10, POSTCODE2: 10 },
  ...{ DISPLAY_ADDRESS: 120, BRANCH_ID: 20, DESCRIPTION: 32_000 },
};
/** Without these a reader cannot tell which home it is, whether it is for sale, and for how much. */
const NEEDED = ["AGENT_REF", "STATUS_ID", "TRANS_TYPE_ID", "PRICE"];
const USUAL = ["BRANCH_ID", "ADDRESS_2", "TOWN", "POSTCODE1", "DISPLAY_ADDRESS", "SUMMARY", "DESCRIPTION", "BEDROOMS", "PROP_SUB_ID", "PUBLISHED_FLAG"];
const DATES = ["CREATE_DATE", "UPDATE_DATE", "LET_DATE_AVAILABLE"];
const KNOWN = new Set(
  (
    "AGENT_REF ADDRESS_1 ADDRESS_2 ADDRESS_3 ADDRESS_4 TOWN COUNTY COUNTRY_CODE POSTCODE1 POSTCODE2 SUMMARY DESCRIPTION BRANCH_ID STATUS_ID BEDROOMS BATHROOMS LIVING_ROOMS " +
    "PRICE PRICE_QUALIFIER PROP_SUB_ID CREATE_DATE UPDATE_DATE DISPLAY_ADDRESS PUBLISHED_FLAG LET_DATE_AVAILABLE LET_BOND ADMINISTRATION_FEE LET_TYPE_ID LET_FURN_ID " +
    "LET_RENT_FREQUENCY LET_CONTRACT_IN_MONTH LET_CONTRACT_IN_MONTHS LET_WASHING_MACHINE_FLAG LET_DISHWASHER_FLAG LET_BURGULAR_ALARM_FLAG LET_BURGLAR_ALARM_FLAG LET_BILL_INC_WATER LET_BILL_INC_GASE LET_BILL_INC_GAS " +
    "LET_BILL_INC_ELECTRICITY LET_BILL_INC_TV_LICENCE LET_BILL_INC_TV_SUBSCRIPTION LET_BILL_INC_INTERNET TENURE_TYPE_ID TRANS_TYPE_ID MIN_SIZE_ENTERED MAX_SIZE_ENTERED " +
    "AREA_SIZE_UNIT_ID BUSINESS_FOR_SALE_FLAG PRICE_PER_UNIT NEW_HOME_FLAG NEW_HOME_STYLE NEW_HOME_SITE_PROFILE"
  ).split(" "),
);
const known = (name) =>
  KNOWN.has(name) ||
  /^FEATURE([1-9]|10)$/.test(name) ||
  /^COMM_CLASS_ORDER_[1-6]$/.test(name) ||
  /^MEDIA_(IMAGE|FLOOR_PLAN|DOCUMENT|VIRTUAL_TOUR|SITE_PLAN)(_TEXT)?_\d{2}$/.test(name);

const count = (number, one, many) => `${number} ${number === 1 ? one : many}`;
const short = (text, length = 40) => {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > length ? `${line.slice(0, length)}…` : line;
};
const isDate = (text) => {
  const found = /^(\d{4})-(\d\d)-(\d\d)(?: (\d\d):(\d\d)(?::(\d\d))?)?$/.exec(text);
  if (!found) return false;
  const [year, month, day, hour = 0, minute = 0, second = 0] = found.slice(1).map((part) => Number(part ?? 0));
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day && hour < 24 && minute < 60 && second < 60;
};

/**
 * What stops a file from being read stands in `faults`, what is only worth a look in `hints`. `facts` holds what was
 * understood, or null when the text is no BLM file.
 */
export function checkBlm(input) {
  const faults = [];
  const hints = [];
  const done = (facts = null) => ({ faults, hints, facts });
  const text = input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");

  if (!text.trim()) {
    faults.push({ where: "File", text: "The file is empty." });
    return done();
  }
  // The sections, each on a line of its own and in this order.
  const found = ["HEADER", "DEFINITION", "DATA", "END"].map((name) => {
    const exact = new RegExp(`^[ \\t]*#${name}#[ \\t]*$`, "m").exec(text);
    const loose = exact ?? new RegExp(`#\\s*${name}\\s*#`, "i").exec(text);
    return { name, exact: Boolean(exact), at: loose?.index ?? -1, after: loose ? loose.index + loose[0].length : -1 };
  });
  const [header, definition, data, end] = found;
  if (header.at < 0 && definition.at < 0 && data.at < 0) {
    const start = text.trim();
    const readable = /^[\x20-\x7e\n\t\u00a0-\uffff]{1,60}/.exec(start.slice(0, 60))?.[0].length === Math.min(60, start.length) && !start.includes("\u0000");
    faults.push({
      where: "File",
      text: `This is not a BLM file. One starts with the line #HEADER#${readable ? `, this one with "${short(start, 30)}"` : ""}.`,
    });
    return done();
  }
  for (const section of found) {
    if (section.at < 0)
      faults.push({
        where: "Structure",
        text:
          section === end
            ? "The line #END# is missing. The file may have broken off on the way, so most readers refuse it."
            : `The line #${section.name}# is missing.`,
      });
    else if (!section.exact) faults.push({ where: "Structure", text: `#${section.name}# has to stand alone on its line, in capitals and without spaces.` });
  }
  if (header.at < 0 || definition.at < 0 || data.at < 0) return done();
  const places = found.filter((section) => section.at >= 0).map((section) => section.at);
  if (places.some((at, index) => index > 0 && at < places[index - 1])) {
    faults.push({ where: "Structure", text: "The sections have to come in the order #HEADER#, #DEFINITION#, #DATA#, #END#." });
    return done();
  }

  // The header names the separators.
  const attributes = new Map();
  for (const line of text.slice(header.after, definition.at).split("\n")) {
    const pair = /^\s*([^:]+?)\s*:\s*(.*?)\s*$/.exec(line);
    if (pair) attributes.set(pair[1].toUpperCase(), pair[2]);
  }
  const version = attributes.get("VERSION") ?? "";
  if (!version) faults.push({ where: "Header", text: "Version is missing. The usual line is: Version : 3" });
  else if (!/^3[ai]?$/i.test(version)) hints.push({ where: "Header", text: `Version is "${short(version, 20)}". These rules are for version 3.` });
  const separator = (name, usual) => {
    const value = attributes.get(name);
    if (!value) {
      faults.push({ where: "Header", text: `${name} is missing, the character that ends ${name === "EOF" ? "a field" : "a property"}. The usual line is: ${name} : '${usual}'` });
      return usual;
    }
    if (/^'[^']'$/.test(value)) return value[1];
    const inside = /^[‘’'"“”`´]?(.)[‘’'"“”`´]?$/u.exec(value)?.[1];
    if (!inside) {
      faults.push({ where: "Header", text: `${name} has to be one character in straight single quotes, like '${usual}'. Found: ${short(value, 20)}` });
      return usual;
    }
    (/[‘’“”]/.test(value) ? faults : hints).push({ where: "Header", text: `${name} stands in the wrong quotes. Write '${inside}' with straight single quotes.` });
    return inside;
  };
  const eof = separator("EOF", "^");
  const eor = separator("EOR", "~");
  if (eof === eor) {
    faults.push({ where: "Header", text: "EOF and EOR are the same character, so fields and properties cannot be told apart." });
    return done();
  }

  // The names of the fields.
  const line = text.slice(definition.after, data.at);
  const ends = line.indexOf(eor);
  if (ends < 0) faults.push({ where: "Definition", text: `The list of fields does not end with ${eor}.` });
  const names = (ends < 0 ? line : line.slice(0, ends)).split(eof).map((name) => name.replace(/\s+/g, ""));
  const closed = names.at(-1) === "";
  if (closed) names.pop();
  else if (ends >= 0) hints.push({ where: "Definition", text: `The specification ends the last field with ${eof} as well, before ${eor}.` });
  if (names.length < 2) {
    faults.push({ where: "Definition", text: `The fields cannot be told apart with ${eof}. Check EOF in the header.` });
    return done();
  }
  const twice = [...new Set(names.filter((name, index) => name && names.indexOf(name) !== index))];
  if (twice.length) faults.push({ where: "Definition", text: `${twice.slice(0, 5).join(", ")} stands in the list more than once.` });
  if (names.some((name) => !name)) faults.push({ where: "Definition", text: "A field has no name." });
  const strange = names.filter((name) => name && !known(name));
  if (strange.length)
    hints.push({ where: "Definition", text: `Not in the public list of fields: ${strange.slice(0, 8).join(", ")}${strange.length > 8 ? ` and ${strange.length - 8} more` : ""}. A strict reader refuses the file.` });
  const has = (name) => names.includes(name);
  for (const name of NEEDED) if (!has(name)) faults.push({ where: "Definition", text: `${name} is missing. Without it a home cannot be read.` });
  const absent = USUAL.filter((name) => !has(name));
  if (absent.length) hints.push({ where: "Definition", text: `Most readers also expect ${absent.join(", ")}.` });
  const firstMedia = names.findIndex((name) => name.startsWith("MEDIA_"));
  if (firstMedia >= 0 && names.slice(firstMedia).some((name) => !name.startsWith("MEDIA_")))
    hints.push({ where: "Definition", text: "The specification puts all MEDIA fields after the other fields." });

  // The homes.
  const body = text.slice(data.after, end.at < 0 ? undefined : end.at);
  const parts = body.split(eor);
  const rest = parts.pop();
  if (rest.trim()) faults.push({ where: "Data", text: `The last property does not end with ${eor}. It starts with "${short(rest, 30)}".` });
  const records = parts.filter((part) => part.trim());
  if (!records.length) faults.push({ where: "Data", text: "There is no property in the file." });
  const facts = { version, eof, eor, fields: names.length, properties: records.length, sales: 0, lettings: 0 };
  const seen = new Map();

  for (const [index, record] of records.entries()) {
    const values = record.replace(/^\s*\n/, "").trimStart().split(eof);
    if ((closed || values.length > names.length) && !values.at(-1).trim()) values.pop();
    const at = names.indexOf("AGENT_REF");
    const reference = at >= 0 ? (values[at] ?? "").trim() : "";
    const where = `Property ${index + 1}${reference ? `, ${short(reference, 24)}` : ""}`;
    if (values.length !== names.length) {
      faults.push({
        where,
        text: `${count(values.length, "field", "fields")} instead of ${names.length}. A field is missing or one is too many, or a text holds the character ${eof} or ${eor}.`,
      });
      continue;
    }
    const home = new Map(names.map((name, place) => [name, values[place].trim()]));
    const of = (name) => home.get(name) ?? "";

    if (at >= 0 && !reference) faults.push({ where, text: "AGENT_REF is empty, so the home has no reference." });
    if (reference) {
      if (seen.has(reference)) faults.push({ where, text: `The reference stands at property ${seen.get(reference)} already.` });
      else seen.set(reference, index + 1);
    }
    for (const [name, codes] of Object.entries(CODES)) {
      const value = of(name);
      if (!has(name) || codes.has(value)) continue;
      if (!value) {
        if (name === "STATUS_ID" || name === "TRANS_TYPE_ID") faults.push({ where, text: `${name} is empty.` });
        continue;
      }
      if (name === "STATUS_ID" && /^[67]$/.test(value)) {
        hints.push({ where, text: `STATUS_ID ${value} means sold or let and is not part of the usual list, 0 to 5. Agree on it with the receiver.` });
        continue;
      }
      faults.push({ where, text: `${name} is "${short(value, 20)}". Allowed: ${[...codes].map(([code, word]) => `${code} ${word[0].toLowerCase()}${word.slice(1)}`).join(", ")}.` });
    }
    const letting = of("TRANS_TYPE_ID") === "2";
    if (of("TRANS_TYPE_ID") === "1") facts.sales += 1;
    if (letting) facts.lettings += 1;

    const price = of("PRICE");
    if (has("PRICE")) {
      if (price && !/^\d+(\.\d+)?$/.test(price)) faults.push({ where, text: `PRICE is "${short(price, 20)}". It has to be a plain number, without currency signs and commas.` });
      else if ((!price || Number(price) === 0) && of("PRICE_QUALIFIER") !== "1") hints.push({ where, text: "PRICE is empty or 0. For a price on application, PRICE_QUALIFIER has to be 1." });
    }
    if (letting && price && !of("LET_RENT_FREQUENCY")) hints.push({ where, text: "A rent without LET_RENT_FREQUENCY. A reader cannot tell a weekly rent from a monthly one." });
    if (letting && /^[1-4]$/.test(of("STATUS_ID"))) hints.push({ where, text: `STATUS_ID ${of("STATUS_ID")} belongs to sales, but this is a letting. Let agreed is 5.` });
    if (of("TRANS_TYPE_ID") === "1" && of("STATUS_ID") === "5") hints.push({ where, text: "STATUS_ID 5 means let agreed, but this is a sale." });
    for (const name of ["BEDROOMS", "BATHROOMS", "LIVING_ROOMS"])
      if (of(name) && !/^\d{1,2}$/.test(of(name))) faults.push({ where, text: `${name} is "${short(of(name), 20)}". It has to be a whole number.` });
    for (const name of DATES)
      if (of(name) && !isDate(of(name))) faults.push({ where, text: `${name} is "${short(of(name), 24)}". Dates look like 2027-01-31 09:30:00.` });
    const type = of("PROP_SUB_ID");
    if (type && !TYPES.has(type)) hints.push({ where, text: `PROP_SUB_ID "${short(type, 20)}" is not in the list of 2008. Check that the receiver knows it.` });

    for (const [name, longest] of Object.entries(LONGEST))
      if (of(name).length > longest) hints.push({ where, text: `${name} has ${of(name).length} characters, ${longest} fit.` });
    for (let number = 1; number <= 10; number += 1)
      if (of(`FEATURE${number}`).length > 60) hints.push({ where, text: `FEATURE${number} has ${of(`FEATURE${number}`).length} characters, 60 fit.` });
    if (of("SUMMARY").length > 300) hints.push({ where, text: `SUMMARY has ${of("SUMMARY").length} characters. Rightmove shows 300.` });
    if (/<[a-z/][^>]*>/i.test(of("SUMMARY"))) hints.push({ where, text: "SUMMARY holds HTML, which is not allowed there." });
    if (/https?:\/\/|www\./i.test(of("SUMMARY") + of("DESCRIPTION"))) hints.push({ where, text: "The text holds a web address. Links to other sites are not allowed in SUMMARY and DESCRIPTION." });
    if (/\uFFFD|Ã.|â€|Â£/.test(record)) hints.push({ where, text: "Some letters arrived broken, for example in place of £ or é. The file was saved in another character set than it says." });
    const pictures = names.filter((name) => /^MEDIA_IMAGE_\d{2}$/.test(name) && Number(name.slice(-2)) < 60);
    if (pictures.length && !of(pictures[0]) && pictures.some((name) => of(name))) hints.push({ where, text: `${pictures[0]} is empty, so the home has no main photo.` });
    for (const name of names.filter((one) => /^MEDIA_(IMAGE|FLOOR_PLAN)_TEXT_\d{2}$/.test(one)))
      if (of(name) && !of(name.replace("_TEXT", ""))) {
        hints.push({ where, text: `${name} has a caption, but ${name.replace("_TEXT", "")} names no file.` });
        break;
      }
  }
  const said = attributes.get("PROPERTY COUNT");
  if (said && Number(said) !== records.length) hints.push({ where: "Header", text: `Property Count says ${short(said, 12)}, the file holds ${records.length}.` });
  return done(facts);
}
