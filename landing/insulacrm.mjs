import { DEMO, GITHUB, figure, part, table } from "./kit.mjs";

export default ({ say, sources }) => ({
  path: "compare/insulacrm-alternative/",
  search: "insulacrm alternative",
  short: "InsulaCRM",
  title: "InsulaCRM Alternative for Real Estate Agencies",
  description: "InsulaCRM was built for wholesalers, InvizoCRM for agencies with listings, viewings and lettings. The differences with sources, and when to keep InsulaCRM.",
  heading: "An InsulaCRM alternative for real estate agencies",
  teaser: "A wholesaler's tool next to one made for agencies.",
  answer:
    "InsulaCRM was designed for wholesalers and has a second mode for agents. InvizoCRM was made for agencies only: it follows a home from the valuation to the handover, covers lettings, and has an assistant on your website that books viewings.",
  action: ["Try the InvizoCRM demo", DEMO],
  second: ["Get it from GitHub", GITHUB],
  small: "Both are free and run on your own server.",
  proof: `<p class="title">The stages of a deal in each product</p>
<div class="sheet">
<dl class="facts long">
<div><dt>InsulaCRM, wholesaling</dt><dd>${say("insula.wholesale")}</dd></div>
<div><dt>InsulaCRM, agent mode</dt><dd>${say("insula.agent")}</dd></div>
<div><dt>InvizoCRM, selling</dt><dd>Valuation booked, Instruction signed, On the market, Offer accepted, Contracts signed, Sold</dd></div>
<div><dt>InvizoCRM, rentals</dt><dd>Enquiry, Viewing, Application, Lease sent, Rented</dd></div>
</dl>
<p>InsulaCRM's stages as its readme names them. InvizoCRM also keeps a board for people who buy.</p>
</div>`,
  body: [
    part(
      "table",
      "The differences for an agency",
      `${table(
        "InsulaCRM and InvizoCRM",
        ["", "InsulaCRM", "InvizoCRM"],
        [
          ["Homes for sale", say("insula.listings"), "Homes with photos, floor plans, files, price history and a public page for each"],
          ["Lettings", "Not named", "A board of its own, rents per month, tenants matched with homes"],
          ["Tools for wholesaling", say("insula.tools"), "No"],
          ["Do-not-contact list", say("insula.dnc"), "Yes, with quiet hours in the time zone of your agency"],
          ["On your website", say("insula.form"), "A chat with an assistant that finds homes and books viewings and valuations"],
          ["AI", say("insula.ai"), "Answers visitors, drafts replies and summaries, with your own key. Tried with a stand-in only. An MCP server for your own AI app"],
          ["Listing feeds", "Not named", "Reads BLM, OpenImmo, REAXML and Kyero files and RESO services. Writes XML, CSV and JSON"],
          ["Text messages", say("insula.sms"), "Text messages and WhatsApp through your Telnyx account. Tried with a stand-in only"],
          ["Company sign-in", say("insula.sso"), "OpenID Connect and LDAP"],
          ["Plugins", say("insula.plugins"), "No. An API and webhooks"],
          ["Licence", say("insula.licence"), "AGPL, version 3"],
          ["Built with", say("insula.built"), "Next.js and PostgreSQL"],
          ["Latest release", say("insula.release"), "0.1.0, 26 December 2026"],
        ],
      )}
<p>“Not named” means that we did not find it in the readme. We read it and did not install InsulaCRM. If something is wrong, <a href="${GITHUB}/issues">tell us</a>.</p>
${sources()}`,
      { wide: true },
    ),
    part(
      "week",
      "What an agency's week looks like in InvizoCRM",
      figure(
        "pages/calendar",
        "A week in the calendar of InvizoCRM with viewings, valuations, an open house and a team meeting",
        "Viewings, valuations and an open house in one calendar. Visitors are offered only the times that are left, with the time to travel that you set. The names are invented.",
      ),
      { wide: true },
    ),
    part(
      "keep",
      "When InsulaCRM is the better choice",
      `<ul>
<li>You buy contracts and assign them. It works out after-repair values and highest offers, stacks lists, and keeps a database of cash buyers. InvizoCRM has none of this.</li>
<li>You call and text owners in the United States and need do-not-contact lists and calling hours by ZIP code.</li>
<li>You want the program in your language. InsulaCRM has ${say("insula.languages").toLowerCase()}. Our CRM is in English.</li>
<li>You want to sell a changed version without sharing your code. Its ${say("insula.licence")} licence allows that. Our AGPL does not.</li>
</ul>
<p>One thing to know before you switch its modes: according to the readme, ${say("insula.switch")}.</p>`,
    ),
    part(
      "moving",
      "Moving over",
      `<p>InsulaCRM ${say("insula.export")}. InvizoCRM reads these files under Settings, Move in. There is no ready-made setting for them, so you choose which column fills which field, and a trial shows the result before anything is saved. A file import can be undone for 30 days. <a href="/docs/moving-in.html">How moving in works</a></p>
<p>Your do-not-contact list matters most. Put it in a column called “Do not call” or “Unsubscribed”, and these people stay on the list even after an undo.</p>
<p>InvizoCRM is version 0.1.0 and no agency uses it for daily work yet. We tried moving in with invented files, never with a real export from InsulaCRM. Keep it until you have compared the results.</p>`,
    ),
  ].join("\n"),
  end: {
    title: "Follow one viewing from the chat to the calendar",
    text: "Open the demo, ask the chat on the example website for a home, and book. The lead and the appointment are then in your copy of the CRM.",
  },
  related: ["compare/open-source-real-estate-crms/", "real-estate-chatbot-open-source/"],
});
