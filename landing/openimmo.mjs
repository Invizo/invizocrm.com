import { DEMO, GITHUB, c, code, figure, part, table } from "./kit.mjs";

export default ({ say, cite, sources }) => ({
  path: "feeds/openimmo/",
  search: "openimmo open source software",
  short: "OpenImmo",
  technical: true,
  title: "OpenImmo Open-Source Software with Sample XML",
  description: "Read OpenImmo XML with free, open-source software. Which elements become which fields, a sample file to download, and what OpenImmo 2.0 changes.",
  heading: "OpenImmo files in free, open-source software",
  teaser: "Which German elements become which fields, with a sample file.",
  answer:
    "InvizoCRM reads OpenImmo XML, the format in which estate software in German-speaking countries passes on homes. The program is free and open source, and you can download a sample file with two invented homes to try it, or to test a reader of your own.",
  action: ["Download the sample file", "/feeds/openimmo/sample.xml"],
  second: ["Install InvizoCRM", "/install/"],
  small: "Two homes, one for sale and one to rent. Use the file freely.",
  proof: `<p class="title">sample.xml, shortened</p>
${code(
  "A shortened OpenImmo file with one home for sale",
  `<immobilie>
  <objektkategorie>
    <vermarktungsart KAUF="true" MIETE_PACHT="false"/>
    <objektart>
      <haus haustyp="EINFAMILIENHAUS"/>
    </objektart>
  </objektkategorie>
  <geo>
    <ort>Musterhafen</ort>
    <strasse>Hafenstraße</strasse>
    <hausnummer>14</hausnummer>
  </geo>
  <preise><kaufpreis>465000.00</kaufpreis></preise>
  <flaechen><wohnflaeche>132</wohnflaeche></flaechen>
</immobilie>`,
)}`,
  body: [
    part(
      "fields",
      "Which elements are read",
      `${table(
        "OpenImmo elements and the fields they fill",
        ["Element", "Meaning", "In InvizoCRM"],
        [
          [c("openimmo_obid"), "Number of the home across systems", "How the home is found again at the next import"],
          [c("objektnr_extern"), "Your reference", "Listing number"],
          [c("vermarktungsart"), "For sale or to rent", "For sale or rent"],
          [c("objektart"), "House, flat, land and so on", "Type"],
          [`${c("strasse")}, ${c("hausnummer")}, ${c("plz")}, ${c("ort")}`, "Address", "Address"],
          [c("kaufpreis"), "Asking price", "Price"],
          [`${c("nettokaltmiete")}, ${c("kaltmiete")}, ${c("warmmiete")}`, "Rent without and with costs", "Price, from the first one that is filled"],
          [c("wohnflaeche"), "Living space", "Interior size"],
          [c("grundstuecksflaeche"), "Size of the land", "Lot size"],
          [`${c("anzahl_schlafzimmer")}, ${c("anzahl_badezimmer")}`, "Bedrooms and bathrooms", "Bedrooms and bathrooms"],
          [`${c("etage")}, ${c("baujahr")}`, "Floor and year built", "Floor and year built"],
          [c("wertklasse"), "Energy class", "Energy rating"],
          [`${c("objekttitel")}, ${c("objektbeschreibung")}, ${c("lage")}`, "Headline, description, location", "Description"],
          [c("TITELBILD"), "Main picture", "First photo"],
          [c("GRUNDRISS"), "Floor plan", "Floor plan"],
        ],
      )}
<p>A home waits in a list, with the reason, when a value is unknown or something important is missing. A file without a currency is read as euros.</p>`,
    ),
    part(
      "changes",
      "Changed, sold, deleted",
      `<ul>
<li>${c('aktionart="DELETE"')} withdraws the home. It is not deleted, so its viewings, notes and offers stay.</li>
<li>${c("verkaufstatus")} sets whether a home is active, under offer or sold.</li>
<li>If ${c("objektadresse_freigeben")} is ${c("false")}, visitors do not see the street.</li>
<li>A field that one of your people changed by hand is left alone from then on.</li>
<li>If more than half of the homes are missing, nothing changes until an admin agrees.</li>
</ul>`,
    ),
    part(
      "steps",
      "Bring a file in",
      `<ol>
<li>Open Settings, Listing feeds and choose Add a feed.</li>
<li>Choose where it comes from: a web address, a folder on an SFTP server, or a file that you upload. A ZIP file with the XML and its pictures works too.</li>
<li>Choose OpenImmo as the format and who gets new homes.</li>
<li>Look at the first ten homes as they were understood, then choose Start importing.</li>
</ol>`,
    ),
    part(
      "picture",
      "The sample file, as InvizoCRM understood it",
      figure(
        "pages/feed-openimmo",
        "InvizoCRM shows the two homes of the sample file before it adds them. The first is open: Hafenstraße 14, Musterhafen, a house for 465000 euros with 132 square metres and energy rating C",
        "Nothing has been added at this point. The texts stay in the language of the file.",
      ),
    ),
    part(
      "next",
      "OpenImmo 1.2.7 and OpenImmo 2.0",
      `<p>OpenImmo is kept by an association in Germany and is used in ${say("openimmo.countries")}. The XML version usually travels as ${say("openimmo.zip")}. That is the version InvizoCRM reads, and the sample file uses 1.2.7.</p>
<p>OpenImmo 2.0 works differently: ${say("openimmo.next")}. InvizoCRM does not speak it yet. If your software provider moves to it, ask how long they will keep sending XML.</p>
<p>The schema is not part of our download. You get it ${cite("openimmo", "from the association")}.</p>
${sources()}`,
    ),
    part(
      "limits",
      "What it does not do",
      `<ul>
<li>It does not write OpenImmo. Homes leave InvizoCRM with RESO names, or as XML, CSV or JSON with names that you choose.</li>
<li>${c("anzahl_zimmer")}, the number of all rooms, is not read. InvizoCRM counts bedrooms.</li>
<li>The reader was written from public descriptions and tried with files made for that purpose, not yet with a file from a real provider. We could not check the sample against the official schema here, so tell us if a strict reader refuses it.</li>
<li>The CRM itself is in English. Your own texts can be in any language.</li>
</ul>`,
    ),
  ].join("\n"),
  end: {
    title: "Try it with your own export",
    text: `Install InvizoCRM on your computer and upload a file from your current software. If it is read wrongly, <a href="${GITHUB}/issues">send us a shortened example</a> without personal data. To see the CRM first, open the <a href="${DEMO}">demo</a>.`,
    action: ["Install InvizoCRM", "/install/"],
    second: ["Get it from GitHub", GITHUB],
  },
  related: ["feeds/kyero-xml/", "compare/open-source-real-estate-crms/"],
});
