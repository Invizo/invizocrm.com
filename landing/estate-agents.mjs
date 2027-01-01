import { DEMO, GITHUB, c, figure, pairs, part, picture } from "./kit.mjs";

export default ({ say, cite, sources }) => ({
  path: "open-source-estate-agent-software/",
  search: "open source estate agent software",
  short: "Estate agent software",
  title: "Open-Source Estate Agent Software, Self-Hosted",
  description: "Free estate agent software for your own server: vendors, applicants, valuations, viewings, offers, sales progression and lettings. Reads BLM files.",
  heading: "Open-source estate agent software for sales and lettings",
  teaser: "Vendors, applicants, valuations, sales progression and BLM files, in UK terms.",
  answer:
    "InvizoCRM keeps your vendors, applicants, valuations, viewings, offers and sales progression in one place, on a server you control. It costs nothing per user or per branch, and it reads BLM files from other systems.",
  action: ["Try the demo", DEMO],
  second: ["Install it", "/install/"],
  small: "Free under the AGPL. The demo needs no account.",
  proof: `<p class="title">One accepted offer, and what comes next</p>
${picture(
  "pages/deal",
  "A sale in InvizoCRM: an offer of £505,000 was rejected, one of £515,000 subject to survey was accepted, and the closing checklist has started with dates and names",
  { now: true },
)}`,
  body: [
    part(
      "words",
      "Your words, and where to find them",
      `${pairs([
        ["Vendor or landlord", "A contact, linked to the home as its owner. Visitors never see who owns a home"],
        ["Applicant", "A request with budget, areas, bedrooms and a move date. It is compared with your homes all the time"],
        ["Valuation", "An appointment of its own kind. Owners can book one on your website, at times when a valuer is free"],
        ["Instruction", "The stage “Instruction signed” on the Selling board"],
        ["Particulars", "A public page for each published home, with photos, floor plans and a form for questions"],
        ["Viewing", "Booked with the travel time you set in between. The applicant gets an email with a link to move or cancel it"],
        ["Offer", "Amount, conditions and end date, with counter-offers. The history stays on the deal"],
        ["Sales progression", "A checklist with dates and names that starts by itself when you accept an offer"],
        ["Lettings", "A board of their own, from enquiry to rented. Rents are kept per month"],
        ["Branch", "A team with its own areas, address and opening hours. New enquiries go to the branch of the home"],
        ["Fee", "A percentage or a fixed amount, split between agency, agents and partners"],
      ])}
<p>The program is made for agencies in any country, so some words differ: it says “Lawyer instructed” and “Rentals”. You can rename stages and checklist steps in the settings.</p>`,
    ),
    part(
      "board",
      "From valuation to sold on one board",
      figure(
        "pages/board",
        "The Selling board in InvizoCRM with the columns Valuation booked, Instruction signed and On the market, and the price of each home in pounds",
        "The home that has waited longest in a stage stands on top, and one that waits too long is marked as stuck. The homes and people are invented.",
      ),
      { wide: true },
    ),
    part(
      "portals",
      "Rightmove, Zoopla and BLM files",
      `<p><strong>Into InvizoCRM:</strong> it reads BLM files that you upload or that another system puts on an SFTP server. You see how the homes were understood before one is added. If you have a file at hand, the <a href="/feeds/rightmove-blm/">free BLM checker</a> shows what is wrong with it.</p>
<p><strong>Out to portals:</strong> InvizoCRM does not publish to Rightmove, Zoopla or OnTheMarket. Rightmove takes UK sales and lettings through its own ${cite("rightmoveFeed", say("rightmove.api"))}, and no portal has accepted InvizoCRM yet. What you can offer today is a file feed with RESO names, or XML, CSV or JSON, to a portal or website that collects one.</p>
<p><strong>Enquiries:</strong> forward the emails from your portals. InvizoCRM reads the name, the contact details and the reference of the home, and makes a lead. An email it cannot read waits for a person.</p>
<p>If you have to publish to the portals this month, look at Property Hive, a WordPress plugin with a free CRM. Its plan with exports to ${say("hive.portals")} costs ${say("hive.export")}. Our <a href="/compare/open-source-real-estate-crms/">comparison of six products</a> has the details.</p>
${sources()}`,
    ),
    part(
      "website",
      "An assistant for the evenings",
      `<p>Many enquiries arrive when the office is closed. The assistant in the chat of your website answers from your published homes and help pages, finds homes that fit, and offers viewing times from your agents' working hours. It books only after the applicant says yes.</p>
<p>You connect an AI provider with your own key and can turn it off at any time. <a href="/real-estate-chatbot-open-source/">How the chatbot works</a> has a page of its own.</p>`,
    ),
    part(
      "missing",
      "What it does not cover",
      `<ul>
<li>No anti-money-laundering or identity checks. “Collect identity documents” is a step on the checklist, and you do the check elsewhere.</li>
<li>No client accounts, deposits, rent collection or maintenance for managed lettings.</li>
<li>No energy certificate lookup, and no phone calls.</li>
<li>BLM files, portal emails and the assistant were tried with invented examples, not yet with a real provider, portal or AI service.</li>
<li>No agency uses it for daily work yet. It is version 0.1.0, so run it beside your current system first.</li>
</ul>`,
    ),
    part(
      "moving",
      "Bring your records over",
      `<p>Export contacts, applicants, homes and deals from your current software as CSV or Excel and add all files at once. A trial shows what would be new, what would be refused and why, and nothing is saved until you agree. You can undo a file import for 30 days.</p>
<p>Write dates as ${c("2027-01-31")}, and give every record a number so that the files can refer to each other. <a href="/docs/moving-in.html">Moving in</a> shows which headings are understood.</p>`,
    ),
  ].join("\n"),
  end: {
    title: "Walk through an agency with invented homes",
    text: `The demo opens a private copy that is deleted after a day. If you like it, <a href="${GITHUB}">the whole program</a> is on GitHub, and <a href="/self-hosted-real-estate-crm/">a server with 4 GB</a> is enough to run it.`,
  },
  related: ["feeds/rightmove-blm/", "self-hosted-real-estate-crm/"],
});
