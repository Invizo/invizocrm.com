import { DEMO, GITHUB, part, picture, table } from "./kit.mjs";

export default ({ say, sources }) => ({
  path: "compare/espocrm-real-estate/",
  search: "espocrm real estate alternative",
  short: "EspoCRM",
  title: "EspoCRM Alternative for Real Estate, with Import",
  description: "EspoCRM with its Real Estate extension next to InvizoCRM: what each does for an agency, what the direct import brings over, and when to stay.",
  heading: "An EspoCRM alternative for real estate, with an import",
  teaser: "What changes for an agency, and what the direct import brings over.",
  answer:
    "EspoCRM is a general CRM that gets homes and requests from a free extension. InvizoCRM is made for agencies, and it can read your EspoCRM directly: contacts, properties, requests, deals, tasks and files come over, and a trial shows the result first.",
  action: ["How the import works", "#import"],
  second: ["Try the demo", DEMO],
  small: "Both are open source under the AGPL.",
  proof: `<p class="title">The trial, before anything is saved</p>
${picture("pages/espo-trial-top", "The result of a trial import from EspoCRM: companies, contacts, leads, properties, requests, deals, meetings, calls and tasks with the number read, new and refused", { now: true })}`,
  body: [
    part(
      "table",
      "What changes for an agency",
      `${table(
        "EspoCRM with Real Estate and InvizoCRM",
        ["", "EspoCRM with Real Estate", "InvizoCRM"],
        [
          ["Homes and requests", say("espo.has"), "The same idea, with the reasons for each match"],
          ["Map", say("espo.map"), "A map once you enter a map service"],
          ["Emails with matching homes", say("espo.mail"), "You tick the homes and send them in one email"],
          ["Deals", `Opportunities, with an amount ${say("espo.amount")}`, "Boards for selling and buying, with offers, a closing checklist and the commission split"],
          ["Rentals", say("espo.rent"), "A board of their own, from enquiry to rented. Rents are kept per month, and tenants are matched with homes"],
          ["Homes from other systems", say("espo.api"), "Reads BLM, OpenImmo, REAXML and Kyero files and RESO services"],
          ["On your website", "Its REST API can take in homes and requests from your site", "A public page for each home, and a chat whose assistant books viewings"],
          ["Setup", "EspoCRM, then the extension", "One Docker Compose file"],
          ["Licence", say("espo.licence"), "AGPL, version 3"],
        ],
      )}
<p>This table is about the extension. EspoCRM itself and its paid add-ons can do more. We read the pages and did not install it.</p>
${sources()}`,
      { wide: true },
    ),
    part(
      "over",
      "What comes over",
      `${table(
        "Records in EspoCRM and where they go",
        ["In EspoCRM", "In InvizoCRM"],
        [
          ["Accounts", "Companies"],
          ["Contacts and leads", "Contacts and leads"],
          ["Targets", "Leads"],
          ["Properties and requests", "Properties and requests, matched again"],
          ["Opportunities", "Deals. You choose the stage for each of yours"],
          ["Meetings, calls, tasks", "Appointments, calls, tasks"],
          ["Cases", "Support tickets"],
          ["Documents, notes, attached files", "Files and notes on the same records"],
          ["A field without a match", "A note, or a field that you choose"],
          ["“Do not call” and opted-out addresses", "The list of people who are not contacted"],
          ["Emails", "These stay behind"],
        ],
        { narrow: true },
      )}`,
    ),
    part(
      "import",
      "How the import goes",
      `<ol>
<li>In EspoCRM, create an API user with a key and a role that may read all records, users and teams. InvizoCRM only reads, so your EspoCRM stays as it is.</li>
<li>In InvizoCRM, open Settings, Move in and choose Connect EspoCRM. Enter the address and the key. You see what may be read and how many records there are.</li>
<li>Compare these numbers with your lists. A role that may read only its own records gives fewer, and EspoCRM does not say so.</li>
<li>Choose who takes over whose records, and where the deals of each stage go.</li>
<li>Run the trial. It reads everything, saves nothing and lists each refused record with the reason.</li>
<li>Make a backup, then bring the records in. Run it again later, and only what is new or changed comes over.</li>
</ol>
<p>The import sends no email, starts no rule and tells nobody. <a href="${GITHUB}/blob/main/docs/moving-in.md">The full guide</a> has every detail, and you can also <a href="/docs/moving-in.html">use exported files</a>.</p>`,
      { band: true },
    ),
    part(
      "stay",
      "When to stay with EspoCRM",
      `<ul>
<li>Property is only a part of your business. EspoCRM serves any trade. InvizoCRM serves agencies only.</li>
<li>You have built a lot in it: entities of your own, formulas, workflows. They do not come over.</li>
<li>You want to add a field of your own to matching. With the extension, ${say("espo.fields")}.</li>
<li>You need years of daily use behind a product. EspoCRM has them. InvizoCRM is version 0.1.0.</li>
</ul>
<p>The extension is free and kept up to date. Its latest release is ${say("espo.release")}.</p>`,
    ),
    part(
      "limits",
      "Two things to know first",
      `<p><strong>It was tried with a stand-in.</strong> We built the import from EspoCRM's public description and tested it against a copy of the interface, not yet against a real installation. Use a test copy first.</p>
<p><strong>It has no undo in one step.</strong> An import from files can be undone for 30 days, this one cannot. That is why step 6 begins with a backup.</p>`,
    ),
  ].join("\n"),
  end: {
    title: "Run the trial on a test installation",
    text: "Install InvizoCRM on your computer, connect it to your EspoCRM and read the result. Nothing changes in either until you say so.",
    action: ["Install it in four steps", "/install/"],
    second: ["Get it from GitHub", GITHUB],
  },
  related: ["compare/open-source-real-estate-crms/", "self-hosted-real-estate-crm/"],
});
