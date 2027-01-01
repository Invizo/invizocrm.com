import { DEMO, GITHUB, c, code, figure, part, table } from "./kit.mjs";

export default ({ say, cite, sources }) => ({
  path: "feeds/kyero-xml/",
  search: "kyero xml feed crm",
  short: "Kyero XML",
  technical: true,
  title: "Kyero XML Feed for Your CRM, with Sample File",
  description: "Read a Kyero XML feed into your own CRM. The required fields, a sample file that passes Kyero's schema, the import steps, and how homes get out again.",
  heading: "Read a Kyero XML feed into your own CRM",
  teaser: "Required fields, a sample that passes the schema, and the import steps.",
  answer:
    "Kyero XML is the format in which agents send homes to the property portal Kyero. InvizoCRM, a free and open-source CRM, reads the same feed from a web address, an SFTP server or an upload, and shows each home before it adds one.",
  action: ["Download the sample file", "/feeds/kyero-xml/sample.xml"],
  second: ["Install InvizoCRM", "/install/"],
  small: "Two invented homes in Spain. The file passes Kyero's own schema.",
  proof: `<p class="title">sample.xml, shortened</p>
${code(
  "A shortened Kyero file with one home",
  `<root>
  <kyero><feed_version>3</feed_version></kyero>
  <property>
    <id>sample-1001</id>
    <date>2027-01-01 08:30:00</date>
    <ref>CASA-014</ref>
    <price>465000</price>
    <price_freq>sale</price_freq>
    <type>villa</type>
    <town>Nerja</town>
    <province>Malaga</province>
    <beds>3</beds>
    <baths>2</baths>
    <pool>1</pool>
    ...
  </property>
</root>`,
)}`,
  body: [
    part(
      "fields",
      "What a feed has to contain",
      `${table(
        "Required fields of a Kyero feed",
        ["Field", "Rule", "In InvizoCRM"],
        [
          [c("feed_version"), "3, once at the top", "Not needed"],
          [c("id"), "Your number for the home, up to 50 characters", "How the home is found again"],
          [c("date"), "Last change, as 2027-01-01 08:30:00", "Time of the last change"],
          [c("ref"), "The reference that visitors see", "Listing number"],
          [c("price"), "A whole number without dots or commas", "Price"],
          [c("price_freq"), `${c("sale")}, or ${c("month")} for a long-term rental`, "For sale or rent"],
          [c("type"), "Villa, apartment and so on", "Type"],
          [c("town"), "Town", "City"],
          [c("province"), "Province", "Not read"],
          [`${c("beds")}, ${c("baths")}`, "Whole numbers, 0 if unknown", "Bedrooms and bathrooms"],
          [c("pool"), "1 or 0", "Not read. List it under features as well"],
          [c("desc"), "Text in one or more languages. Required if there are no features", "Description, in English if there is one"],
        ],
      )}
<p>Useful extras are ${c("currency")} (EUR, GBP or USD), ${c("surface_area")} in square metres, ${c("energy_rating")}, ${c("location")} with coordinates, ${c("features")} and ${say("kyero.images")} ${c("images")}. InvizoCRM reads all of these, and from ${c("energy_rating")} only the letter for consumption. It leaves out ${c("url")}, ${c("video_url")}, ${c("new_build")}, ${c("leasehold")} and ${c("country")}. If ${c("country")} is missing, Kyero takes the home to be in ${say("kyero.country")}.</p>
<p>The rules are from Kyero's ${cite("kyeroSpec", "import specification")}, version ${say("kyero.version")}. A feed without reliable dates is processed ${say("kyero.date")} only.</p>
${sources()}`,
    ),
    part(
      "import",
      "Bring a feed in",
      `<ol>
<li>Ask your current software for the address of its Kyero feed, or export the file.</li>
<li>In InvizoCRM, open Settings, Listing feeds and choose Add a feed.</li>
<li>Choose where it comes from: a file at a web address, a folder on an SFTP server, or an upload. Then choose Kyero as the format.</li>
<li>Set how often it is read and who gets new homes.</li>
<li>Look at the first ten homes as they were understood. Nothing is added before you choose Start importing.</li>
</ol>
<p>From then on, each run compares the feed with the last one. Changed homes are updated, and homes that are gone are withdrawn, not deleted. If more than half are missing, nothing changes until an admin agrees.</p>`,
    ),
    part(
      "picture",
      "The sample file, as InvizoCRM understood it",
      `${figure(
        "pages/feed-kyero",
        "InvizoCRM shows the two homes of the sample file before it adds them. The first is open: a villa in Nerja for 465000 euros with three bedrooms, its street marked as hidden",
        "The format has no street, only a rough place. InvizoCRM therefore marks the street as hidden on the public page, and you can add it by hand.",
      )}`,
    ),
    part(
      "check",
      "Check a file before you send it",
      `<p>Kyero publishes a schema and runs a <a href="http://validator.kyero.com/">validator</a> for feeds. On a Mac or Linux computer you can also check a file yourself:</p>
${code("Commands to check a file against the schema", `curl -O http://feeds.kyero.com/assets/kyeroV3.0.xsd\nxmllint --noout --schema kyeroV3.0.xsd sample.xml`)}
<p>We ran this for the sample file on 1 January 2027, and it validates.</p>`,
    ),
    part(
      "out",
      "Send homes out again",
      `<p>InvizoCRM does not write Kyero XML. Its outgoing feeds are files that a website or portal collects:</p>
<ol>
<li>Under Settings, Listing feeds, choose Add an outgoing feed.</li>
<li>Pick the homes: for sale, to rent, or those of one team.</li>
<li>Choose XML, JSON, CSV or RESO names, and name the fields as the receiver wants them.</li>
<li>Give the address of the feed to the receiver. It always holds the homes of that moment, and you can replace the address to end it.</li>
</ol>
<p>Kyero's format puts sizes, pictures and languages inside each other, and our XML has one level. To publish on Kyero, keep the program that writes your feed today.</p>`,
    ),
    part(
      "limits",
      "What else to know",
      `<ul>
<li>A picture marked as a floor plan arrives as an ordinary photo. You can mark it in InvizoCRM.</li>
<li>If a home has texts in several languages, one is taken, and English comes first.</li>
<li>The reader was tried with files made for that purpose, not yet with a feed from a real provider. Try yours on a test installation first.</li>
</ul>`,
    ),
  ].join("\n"),
  end: {
    title: "Look at the CRM, then try your feed",
    text: `The <a href="${DEMO}">demo</a> shows the CRM with invented homes and takes no feeds. For yours, install InvizoCRM on your computer.`,
    action: ["Install InvizoCRM", "/install/"],
    second: ["Get it from GitHub", GITHUB],
  },
  related: ["feeds/openimmo/", "feeds/rightmove-blm/"],
});
