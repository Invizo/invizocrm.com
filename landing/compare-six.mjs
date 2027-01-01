import { DEMO, GITHUB, facts, figure, part, table } from "./kit.mjs";

export default ({ say, cite, sources }) => ({
  path: "compare/open-source-real-estate-crms/",
  search: "best open source real estate crm",
  short: "Six open-source CRMs",
  title: "Best Open-Source Real Estate CRMs Compared, 2027",
  description: "Six open-source real estate CRMs side by side: licence, technology, last release, listing feeds and AI. With sources, and when to pick each one.",
  heading: "Six open-source real estate CRMs compared",
  teaser: "Licence, technology, last release and the best use of each.",
  answer:
    "Which one is best depends on your work: selling homes, wholesaling, running a WordPress site, or building software of your own. Here is what each of the six does well, with sources. We make InvizoCRM, so we also say when another one is the better choice.",
  action: ["See all six in a table", "#table"],
  second: ["Try the InvizoCRM demo", DEMO],
  small: "Read from public pages and code on 1 January 2027.",
  proof: `<p class="title">If this is you, start here</p>
<div class="sheet">
${facts([
  ["You want to build software of your own", `<a href="#atomic">Atomic CRM</a>`],
  ["You wholesale or flip houses", `<a href="#insula">InsulaCRM</a>`],
  ["You run EspoCRM already", `<a href="#espo">Its Real Estate extension</a>`],
  ["You have a WordPress site and need UK portals", `<a href="#hive">Property Hive</a>`],
  ["You want a chatbot that books viewings", `<a href="#invizo">InvizoCRM</a>`],
  ["You are learning to write such a program", `<a href="#prolink">ProLink RealEstateCRM</a>`],
])}
</div>`,
  body: [
    part(
      "table",
      "The six side by side",
      `${table(
        "Six open-source real estate CRMs",
        ["Product", "Licence", "Built with", "Latest release", "Reads listing feeds", "Chatbot for visitors", "MCP server"],
        [
          ["InvizoCRM", "AGPL, version 3", "Next.js and PostgreSQL", "0.1.0, 26 December 2026", "Yes: RESO, BLM, OpenImmo, REAXML, Kyero", "Yes, books viewings", "Yes"],
          ["Atomic CRM", say("atomic.licence"), say("atomic.built"), say("atomic.release"), "Not named", "Not named", "Yes"],
          ["InsulaCRM", say("insula.licence"), say("insula.built"), say("insula.release"), "Not named", "Not named", "Not named"],
          ["EspoCRM with Real Estate", say("espo.licence"), say("espo.built"), say("espo.release"), say("espo.api"), "Not named", "Not named"],
          ["Property Hive", say("hive.licence"), say("hive.built"), say("hive.release"), say("hive.import"), "Not named", "Not named"],
          ["ProLink RealEstateCRM", say("prolink.licence"), say("prolink.built"), say("prolink.release"), "Not named", "Not named", "Not named"],
        ],
      )}
<p>“Not named” means that we did not find it on the product page or in the readme. It can still exist.</p>
${sources()}`,
      { wide: true },
    ),
    part(
      "atomic",
      "Atomic CRM: a base to build on",
      `<p>Marmelab, the makers of react-admin, offer ${say("atomic.template")}. The ${say("atomic.licence")} licence lets you turn it into a closed product of your own. An MCP server is part of it.</p>
<p><strong>Take it</strong> if you have a React developer, or want Marmelab to set it up. The company ${say("atomic.setup")}.</p>
<p><strong>Look elsewhere</strong> if you need lettings, valuations or portal publishing without writing code. Its page lists those as extensions to build. <a href="/compare/atomic-crm/">Atomic CRM next to InvizoCRM</a></p>`,
    ),
    part(
      "insula",
      "InsulaCRM: made for wholesalers",
      `<p>Made for ${say("insula.made")}. It works out after-repair values and highest offers, stacks lists of motivated sellers, and matches deals with cash buyers. A second mode for agents has listings, showings and open houses.</p>
<p><strong>Take it</strong> if you buy and assign contracts. As far as we could find, none of the other five has this.</p>
<p><strong>Look elsewhere</strong> if you run an agency with lettings or want buyers to book on your website. <a href="/compare/insulacrm-alternative/">InsulaCRM next to InvizoCRM</a></p>`,
    ),
    part(
      "espo",
      "EspoCRM: the general CRM with a property extension",
      `<p>EspoCRM is a CRM for any trade. The free extension adds ${say("espo.has").toLowerCase().replace("properties and requests", "Properties and Requests")}, a map, and emails with matching homes.</p>
<p><strong>Take it</strong> if your company already works in EspoCRM, or property is only a part of what you do.</p>
<p><strong>Look elsewhere</strong> if you want offers, closing steps and a website chatbot ready on the first day. <a href="/compare/espocrm-real-estate/">EspoCRM next to InvizoCRM, and how to move</a></p>`,
    ),
    part(
      "hive",
      "Property Hive: a WordPress site with a CRM inside",
      `<p>The free plugin has ${say("hive.free")}. Importing homes takes the smaller paid plan, exports to ${say("hive.portals")} the bigger one for ${say("hive.export")}.</p>
<p><strong>Take it</strong> if your website runs on WordPress and you have to be on the UK portals. InvizoCRM cannot publish there.</p>
<p><strong>Look elsewhere</strong> if you do not use WordPress.</p>`,
    ),
    part(
      "prolink",
      "ProLink RealEstateCRM: code to learn from",
      `<p>A CRM for agents in JavaScript from end to end, with a public demo. Its readme names the MIT licence, but the repository has no licence file, and the last change is from January 2025.</p>
<p><strong>Take it</strong> as an example to study. Ask the makers about the licence before you build a business on it.</p>`,
    ),
    part(
      "invizo",
      "InvizoCRM: an agency CRM with a chatbot that books",
      `<p>This one is ours. The assistant on your website answers buyers, finds homes that fit and books the viewing. Behind it are leads, homes, matching, offers, lettings and listing feeds, in one Docker setup. <a href="${GITHUB}">The code is on GitHub</a>.</p>
<p><strong>Take it</strong> if you want the website, the inbox and the calendar to work together without plugins.</p>
<p><strong>Look elsewhere</strong> if you need a product that agencies already use every day. Ours is version 0.1.0. Its assistant was tested with a stand-in for the AI service and its feed readers with files made for that purpose. The AGPL also asks you to share your changes if you offer a changed version to others over a network.</p>
${figure("inbox", "The inbox of InvizoCRM: conversations on the left, the chat in the middle, and the person, the home and the viewing on the right", "A chat that the assistant started, with the person, the home and the booked viewing beside it.")}`,
    ),
    part(
      "method",
      "How we compared",
      `<p>We read the product pages, readmes, licences and release lists on 1 January 2027. We did not install the other five, so we say nothing about how fast or how pleasant they are. Prices and releases change, so check them before you decide.</p>
<p>Something is wrong or out of date? <a href="${GITHUB}/issues">Tell us on GitHub</a> and we will correct it. All product names belong to their owners.</p>`,
    ),
  ].join("\n"),
  end: {
    title: "Try ours without an account",
    text: "The demo of InvizoCRM opens a private copy with invented homes. There is nothing to install, and the copy is deleted after a day.",
    action: ["Try the InvizoCRM demo", DEMO],
    second: ["Get it from GitHub", GITHUB],
  },
  related: ["compare/atomic-crm/", "compare/espocrm-real-estate/", "compare/insulacrm-alternative/"],
});
