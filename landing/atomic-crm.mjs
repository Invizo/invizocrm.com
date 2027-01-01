import { DEMO, GITHUB, figure, part, table } from "./kit.mjs";

export default ({ say, sources }) => ({
  path: "compare/atomic-crm/",
  search: "atomic crm real estate",
  short: "Atomic CRM",
  title: "Atomic CRM for Real Estate and InvizoCRM",
  description: "Atomic CRM is a real estate template under the MIT licence, InvizoCRM a program you install and use under the AGPL. What each includes, with sources and limits.",
  heading: "Atomic CRM for real estate, next to InvizoCRM",
  teaser: "A template to build on, or a program to install. Both are open source.",
  answer:
    "Atomic CRM by Marmelab is a real estate template that you or a developer adapt, under the MIT licence. InvizoCRM is a program for agencies that you install and use as it is, under the AGPL. Lettings, listing feeds and an assistant for your website are included.",
  action: ["Try the InvizoCRM demo", DEMO],
  second: ["Get it from GitHub", GITHUB],
  small: "We make InvizoCRM. The facts about Atomic CRM come from its own page.",
  proof: `<p class="title">Ready on the first day?</p>
<div class="sheet">
${table(
  "What is included in each product",
  ["", "Atomic CRM", "InvizoCRM"],
  [
    ["Homes, offers, matching", "Yes", "Yes"],
    ["Leads from portal emails", "Yes", "Yes"],
    ["MCP server for AI apps", "Yes", "Yes"],
    ["Register of mandates", "Yes", "No"],
    ["Lettings", "To build", "Yes"],
    ["Commission split", "To build", "Yes"],
    ["Publishing to portals", "To build", "File feeds only"],
    ["Licence", "MIT", "AGPL"],
  ],
  { narrow: true },
)}
</div>`,
  body: [
    part(
      "choose-atomic",
      "Choose Atomic CRM if",
      `<ul>
<li>You want to build your own product. The MIT licence lets you change it, sell it and keep your code to yourself. Our AGPL asks you to share your changes if you offer the program to others over a network.</li>
<li>You have a developer who knows React. Atomic CRM is made to be changed, and its makers write that screens can be adapted with a prompt.</li>
<li>You want its makers to do the work. Marmelab ${say("atomic.setup")}. We offer nothing like that on this site.</li>
<li>Your agency needs a numbered register of mandates, as in France. It is included there. Its demo shows ${say("atomic.demo")}.</li>
<li>You want a project that has been around for longer. Atomic CRM has been public since May 2024, InvizoCRM since December 2026.</li>
</ul>`,
    ),
    part(
      "choose-invizo",
      "Choose InvizoCRM if",
      `<ul>
<li>Nobody in your agency writes code. You install it with Docker and set up fields, stages and rules in the program.</li>
<li>You let homes as well as sell them. Rentals have their own board, from enquiry to rented.</li>
<li>Your homes come from another system. InvizoCRM reads BLM, OpenImmo, REAXML and Kyero files and RESO web services, and looks for changes as often as you choose.</li>
<li>You want buyers to book on your website. The assistant answers from your homes and offers only times when the agent is free.</li>
<li>WhatsApp, text messages and the website chat should arrive in one inbox.</li>
</ul>`,
    ),
    part(
      "table",
      "Feature by feature",
      `${table(
        "Atomic CRM and InvizoCRM in detail",
        ["", "Atomic CRM", "InvizoCRM"],
        [
          ["Enquiries from portals", say("atomic.leads"), "Included, by email or as data, with an optional first answer that offers three free times"],
          ["Buyers matched with homes", say("atomic.matching"), "Included, both ways, with reasons"],
          ["Offers and deals", say("atomic.offers"), "Included, with a closing checklist that starts on an accepted offer"],
          ["Mandates", say("atomic.mandates"), "A stage on the board, no register"],
          ["Lettings", say("atomic.lettings"), "Included"],
          ["Valuations", say("atomic.valuations"), "Owners book a visit online. No report on comparable sales"],
          ["Assistant on your website", "Not named", "Included, with your own AI key"],
          ["WhatsApp and text messages", say("atomic.messages"), "Included through Telnyx, tried with a stand-in only"],
          ["Publishing to portals", say("atomic.portals"), "A file feed that a portal can collect. No portal has accepted a direct connection yet"],
          ["Commission split", say("atomic.commission"), "Included"],
          ["Electronic signature", say("atomic.signature"), "No"],
          ["MCP server", say("atomic.mcp"), `Included, <a href="/real-estate-crm-mcp/">16 functions</a>`],
          ["On a phone", say("atomic.install"), "In the browser, on any screen size"],
          ["Company sign-in", say("atomic.signin"), "OpenID Connect and LDAP"],
          ["Latest release", say("atomic.release"), "0.1.0, 26 December 2026"],
        ],
      )}
<p>“Not named” means that we did not find it on the page for real estate. We read it and did not install Atomic CRM.</p>
${sources()}`,
      { wide: true },
    ),
    part(
      "running",
      "What it takes to run each",
      `<p><strong>Atomic CRM</strong> is built with ${say("atomic.built")}. To work on it you need ${say("atomic.tools")}. For daily use it can run on Supabase, whose paid plans start at ${say("atomic.supabase")} according to Marmelab, or on servers of your own.</p>
<p><strong>InvizoCRM</strong> is one Compose file with the database, the file storage and the app. It runs on <a href="/self-hosted-real-estate-crm/">a server with 4 GB of memory</a>, and we do not host it for you.</p>
<p>Neither charges for users.</p>`,
    ),
    part(
      "matching",
      "The same idea in both: say why a home fits",
      figure(
        "features/matching",
        "The page of 14 Harbour Street in InvizoCRM with two matching buyers and the reasons why they fit",
        "Matching in InvizoCRM. For each buyer you see which wishes the home meets and which it misses. The names and homes are invented.",
      ),
      { wide: true },
    ),
    part(
      "limits",
      "How new InvizoCRM is",
      `<p>InvizoCRM came out on 26 December 2026 as version 0.1.0. No agency uses it for daily work yet, and nobody outside the project has reviewed its security. Its AI assistant was tested with a stand-in, not yet with a real AI service, and its feed readers with files made for that purpose.</p>
<p>Something about Atomic CRM is wrong or out of date? <a href="${GITHUB}/issues">Tell us</a> and we will correct it. Atomic CRM is a product of Marmelab.</p>`,
    ),
  ].join("\n"),
  end: {
    title: "Open both demos side by side",
    text: `Look for the same things in each: add a home, match a buyer, accept an offer. Ours is below, <a href="https://marmelab.com/atomic-crm/industries/real-estate/">theirs is on their page</a>.`,
  },
  related: ["compare/open-source-real-estate-crms/", "real-estate-crm-mcp/"],
});
