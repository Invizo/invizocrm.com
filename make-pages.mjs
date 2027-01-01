// Writes public/features/, public/install/ and public/contact/. Run `pnpm run pages` after a change and commit the result.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { escape, icon, page, whatsapp, whatsappLink } from "./page.mjs";

/** The public address for questions. While it is empty, the contact page shows no email. */
const EMAIL = "";
const GITHUB = "https://github.com/Invizo/invizocrm";
const NUMBER = "+880 1767 588579";
if (!whatsappLink.startsWith(`https://wa.me/${NUMBER.replace(/\D/g, "")}?`)) throw new Error("The WhatsApp numbers differ.");
const whatsappMark = /<svg[\s\S]*?<\/svg>/.exec(whatsapp)[0];
const write = (name, options) => {
  mkdirSync(`public/${name}`, { recursive: true });
  writeFileSync(`public/${name}/index.html`, page({ path: `${name}/`, section: `${name}/`, styles: ["pages.css"], ...options }));
};

// Features. The first of each group is shown large.
const GROUPS = [
  {
    title: "Answer every enquiry",
    features: [
      {
        id: "assistant", icon: "bot-message-square", name: "AI assistant on your website", picture: "chat", docs: "ai-assistant", more: [["How a viewing is booked", "/real-estate-chatbot-open-source/"]],
        alt: "The website of an example agency with the chat open. The assistant offers free viewing times for 31 Market Row",
        text: "It answers buyers in the chat, finds homes that fit and books the viewing once they say yes.",
        points: ["Answers from your homes, help articles, files and web pages", "Offers only times when the agent is free", "Hands over to a person when it should", "Works with the AI service you choose, or with chat flows without AI"],
      },
      {
        id: "inbox", icon: "inbox", name: "One inbox for your team", picture: "/pictures/inbox", docs: "inbox",
        alt: "The inbox with the list of conversations, a chat, and the person, home and viewing beside it",
        text: "Website chat, WhatsApp and text messages arrive in one place, next to the person and the home.",
        points: ["Assign, snooze and pass on conversations", "Saved replies and internal notes", "Drafts and summaries by the AI"],
      },
      {
        id: "help-center", icon: "book-open", name: "Help center", picture: "help", docs: "help-center",
        alt: "The help center with three published articles that the chatbot may answer from",
        text: "Write an answer once. Visitors can read it, and the assistant can use it.",
        points: ["Public page with search", "Shows what people searched for and did not find"],
      },
    ],
  },
  {
    title: "Know your homes and your people",
    features: [
      {
        id: "properties", icon: "house", name: "Properties", picture: "properties", docs: "properties",
        alt: "Homes for sale and rent shown as photos with address, price and status",
        text: "Every home with photos, floor plans, files and the history of its price and status.",
        points: ["As a list, as photos or on a map", "A public page for each published home, with a form for questions", "Owners, notes and documents are never shown to visitors"],
      },
      {
        id: "leads", icon: "user-search", name: "Leads, contacts and companies", picture: "leads", docs: "people-records",
        alt: "The list of leads with how long each person has been waiting, what they want and their budget",
        text: "See who asked, what they want and how long they have been waiting.",
        points: ["Every message, call, note and change on one timeline", "New leads go to the right agent by themselves", "Consent for email, calls, texts and WhatsApp"],
      },
      {
        id: "matching", icon: "puzzle", name: "Buyers matched with homes", picture: "matching", docs: "requests",
        alt: "The page of 14 Harbour Street with two matching buyers and the reasons why they fit",
        text: "Write down what a buyer wants. InvizoCRM compares it with your homes all the time.",
        points: ["Each match says what fits and what does not", "Send chosen homes to a client in one email"],
      },
    ],
  },
  {
    title: "Bring the deal home",
    features: [
      {
        id: "deals", icon: "square-kanban", name: "Deals and offers", picture: "deals", docs: "deals", more: [["In UK terms", "/open-source-estate-agent-software/"]],
        alt: "The deal board with the stages Valuation booked, Instruction signed, On the market and Offer accepted",
        text: "A board for selling, buying and renting. Deals that wait too long are marked as stuck.",
        points: ["Offers and counter-offers with an end date", "A closing checklist that starts when you accept an offer", "Commission split between agency, agents and partners"],
      },
      {
        id: "calendar", icon: "calendar-days", name: "Viewings and valuations", picture: "calendar", docs: "calendar",
        alt: "A week in the calendar with viewings, valuations, an open house and a team meeting",
        text: "Visitors book only times that fit your working hours and leave room to travel.",
        points: ["Clients can move or cancel through a link", "Works with Google and Outlook calendars", "Reminders and feedback after a viewing"],
      },
      {
        id: "today", icon: "chart-column", name: "Today and Results", picture: "/pictures/today", docs: "today-and-results",
        alt: "The page Today with three people waiting for an answer, the plan for the day and one task that is due",
        text: "Start the day with who is waiting. Look back at how fast you answer and which sources bring deals.",
        points: ["Arrange the widgets the way you work", "Every figure opens the list behind it"],
      },
    ],
  },
  {
    title: "Leave the routine to the software",
    features: [
      {
        id: "automation", icon: "workflow", name: "Automation", picture: "automation", docs: "automation",
        alt: "Ready-made rules: a new lead without an answer, a reminder before a viewing, feedback after a viewing",
        text: "Rules that remind, write, assign and create tasks. Start with a ready-made rule or make your own.",
        points: ["Off until you switch a rule on", "Respects consent and quiet hours", "Shows what each rule did and why it stopped"],
      },
      {
        id: "messages", icon: "mail", name: "Email, WhatsApp and text messages", picture: "messages", docs: "email",
        alt: "An email template about a viewing, with its preview beside it",
        text: "Write to clients from their page, with templates that fill in the name, the home and the time.",
        points: ["Send through ToSend, Resend or your own mail server", "WhatsApp and texts through your own Telnyx account", "Read your mailbox next to your clients"],
      },
      {
        id: "moving-in", icon: "folder-input", name: "Moving in and listing feeds", picture: "move", docs: "moving-in", more: [["Moving from EspoCRM", "/compare/espocrm-real-estate/"], ["Check a BLM file", "/feeds/rightmove-blm/"]],
        alt: "The trial run of an import: 5 companies, 18 contacts, 12 leads, 12 properties, 12 deals and 13 notes",
        text: "Bring your records from HubSpot, EspoCRM, Excel or CSV. See the result before anything is saved.",
        points: ["Undo a file import for 30 days", "Reads homes from RESO, BLM, OpenImmo, REAXML, Kyero and CSV files", "Enquiries from portals become leads"],
      },
    ],
  },
  {
    title: "Run your agency your way",
    features: [
      {
        id: "roles", icon: "shield-check", name: "Teams, roles and safe sign-in", picture: "roles", docs: "people-and-roles",
        alt: "The role Agent with a table of who may create, read, edit and delete each kind of record",
        text: "Decide who may see and change what, down to a single field.",
        points: ["Teams and branches with their own area", "Two-step sign-in and company sign-in", "A history of every change"],
      },
      {
        id: "developers", icon: "code-xml", name: "API, webhooks and AI apps", picture: "developers", docs: "api", more: [["All 16 functions for AI apps", "/real-estate-crm-mcp/"]],
        alt: "The API documentation inside InvizoCRM with an example call and the limits",
        text: "Connect your own tools, or let your own AI app work in the CRM with your rights and nothing more.",
        points: ["Documentation that fits your version", "Signed webhooks when something happens", "AI apps connect through MCP and can never delete or export"],
      },
    ],
  },
];

const sizeOf = (file) => {
  const found = /pixelWidth: (\d+)[\s\S]*pixelHeight: (\d+)/.exec(execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file], { encoding: "utf8" }));
  return `width="${found[1]}" height="${found[2]}"`;
};
const picture = ({ picture: name, alt }, eager) => {
  const path = name.startsWith("/") ? name : `/pictures/features/${name}`;
  const phone = `${path}-phone.webp`;
  return `<picture>${existsSync(`public${phone}`) ? `<source media="(max-width: 640px)" srcset="${phone}" ${sizeOf(`public${phone}`)}>` : ""}<img src="${path}.webp" ${sizeOf(`public${path}.webp`)} alt="${escape(alt)}"${eager ? "" : ' loading="lazy"'}></picture>`;
};
const feature = (one, eager) => `<article class="feature" id="${one.id}">
<div class="shot">${picture(one, eager)}</div>
<div class="words">
<h3>${icon(one.icon, 28)}${escape(one.name)}</h3>
<p>${escape(one.text)}</p>
<ul>${one.points.map((point) => `<li>${escape(point)}</li>`).join("")}</ul>
<p class="links"><a href="/docs/${one.docs}.html" aria-label="How it works: ${escape(one.name)}">How it works</a>${(one.more ?? []).map(([words, to]) => `<a href="${to}">${escape(words)}</a>`).join("")}</p>
</div>
</article>`;

write("features", {
  title: "Real Estate CRM Features: AI Chat, Leads, Viewings",
  description: "Everything InvizoCRM does for an estate agency, with pictures: AI assistant, inbox, properties, leads, deals, calendar, automation and more.",
  main: `<main id="content">
<section class="wrap opening">
<h1>Everything InvizoCRM does</h1>
<p class="lead">An open-source real estate CRM with an AI assistant. All of it is in one version, and that version is free.</p>
<nav aria-label="Features on this page"><ul class="jump">
${GROUPS.flatMap(({ features }) => features).map((one) => `<li><a href="#${one.id}">${icon(one.icon)}${escape(one.name)}</a></li>`).join("\n")}
</ul></nav>
</section>
${GROUPS.map(
  ({ title, features }, at) => `<section class="group"><div class="wrap">
<h2>${escape(title)}</h2>
<div class="features-list" data-count="${features.length}">
${features.map((one, place) => feature(one, at === 0 && place === 0)).join("\n")}
</div>
</div></section>`,
).join("\n")}
<section class="wrap closing">
<h2>See it with your own eyes</h2>
<p class="lead">The demo gives you a private copy with invented homes and people. A script plays the AI there. No account is needed.</p>
<p class="go"><a class="button first" href="https://demo.invizocrm.com">Try the demo</a><a class="button" href="/install/">Install it</a></p>
<p>Still choosing? <a href="/compare/open-source-real-estate-crms/">We compared six open-source real estate CRMs</a>.</p>
<p class="small">The pictures show the example agency. All names and homes in them are invented. AI services, WhatsApp, email services, calendars and listing servers were tried with stand-ins only, so test each one before you rely on it.</p>
</section>
</main>`,
});

// Installation
const code = (label, text) => `<pre tabindex="0" aria-label="${label}"><code>${escape(text)}</code></pre>`;
const NEXT = [
  ["globe", "Put it online", "Give your team and clients a web address with HTTPS.", "/docs/put-it-online.html"],
  ["bot-message-square", "Connect the AI", "Choose a service, enter your key and test the assistant.", "/docs/ai-assistant.html"],
  ["folder-input", "Bring your records", "From HubSpot, EspoCRM, Excel or CSV, with a trial run first.", "/docs/moving-in.html"],
  ["archive-restore", "Back up and update", "One command for a backup, three for a new version.", "/docs/backup-and-update.html"],
];
write("install", {
  title: "Installation",
  description: "Install InvizoCRM on your own computer or server with Docker, in four steps.",
  main: `<main id="content" class="wrap narrow">
<section class="opening">
<h1>Install InvizoCRM</h1>
<p class="lead">Four steps on a computer or server with Docker. Most of the time is waiting for the first start.</p>
</section>
<section class="needs" aria-labelledby="needs">
<h2 id="needs">What you need</h2>
<ul>
<li>${icon("server")}<div><strong>A computer or server</strong> with 4 GB of memory and 10 GB of free disk space. <a href="/self-hosted-real-estate-crm/">What we measured</a></div></li>
<li>${icon("terminal")}<div><strong>Docker 28 or newer</strong> with Compose, and Git. <a href="https://docs.docker.com/get-started/get-docker/">Get Docker</a>, or read <a href="/real-estate-crm-docker/">what the Compose file starts</a></div></li>
<li>${icon("lock")}<div><strong>No other account.</strong> A new installation sends nothing to anyone</div></li>
</ul>
</section>
<ol class="steps">
<li><h2>Get the code</h2>
${code("Commands to get the code", "git clone https://github.com/Invizo/invizocrm.git\ncd invizocrm")}
</li>
<li><h2>Make your keys</h2>
${code("Command to make the keys", "./bin/setup")}
<p>This writes the file <code>.env</code> with new random keys. Keep a copy in a safe place. Without it, saved passwords cannot be read again.</p>
</li>
<li><h2>Start it</h2>
${code("Command to start InvizoCRM", "docker compose up -d --wait")}
<p>The first start builds the app and takes a few minutes. Later starts are quick.</p>
</li>
<li><h2>Create your admin account</h2>
${code("Command to create the admin account", "docker compose exec app pnpm setup:admin")}
<p>Open the link it prints. Enter your agency's name, country and currency, and you are in. The link works once and for 24 hours.</p>
</li>
</ol>
<section class="after" aria-labelledby="after">
<h2 id="after">What comes next</h2>
<ul>
${NEXT.map(([name, title, text, to]) => `<li>${icon(name, 28)}<div><h3><a href="${to}">${title}</a></h3><p>${text}</p></div></li>`).join("\n")}
</ul>
</section>
<section class="stuck" aria-labelledby="stuck">
<h2 id="stuck">Something does not work?</h2>
<p>If a port is taken, or you want to know more about a step, read the <a href="/docs/install.html">detailed guide</a>. You can also write to us.</p>
<p class="go"><a class="button green" href="${whatsappLink}" target="_blank" rel="noopener noreferrer">${whatsappMark}Ask on WhatsApp</a><a class="button" href="/contact/">All ways to get help</a></p>
</section>
</main>`,
});

// Contact
write("contact", {
  title: "Contact and support",
  description: "Get help with InvizoCRM: write on WhatsApp, ask on GitHub or report a security problem privately.",
  main: `<main id="content" class="wrap narrow">
<section class="opening">
<h1>Get help with InvizoCRM</h1>
<p class="lead">Ask before you install it, or when something does not work.</p>
</section>
<section class="direct" aria-labelledby="direct">
<h2 id="direct">Write to us directly</h2>
<p>For questions about installing and using InvizoCRM. Our number is <strong>${NUMBER}</strong>.</p>
<p class="go"><a class="button green" href="${whatsappLink}" target="_blank" rel="noopener noreferrer">${whatsappMark}Write on WhatsApp</a>${EMAIL ? `<a class="button" href="mailto:${EMAIL}">${icon("mail")}${EMAIL}</a>` : ""}</p>
</section>
<section class="after" aria-label="Other ways to get help">
<ul>
<li>${icon("circle-question-mark", 28)}<div><h3><a href="${GITHUB}/issues">Report a problem or an idea</a></h3><p>On GitHub, where everyone can see the answer. You need a free GitHub account.</p></div></li>
<li>${icon("book-open", 28)}<div><h3><a href="/docs/">Read the documentation</a></h3><p>Short instructions for every feature, from the first start to backups.</p></div></li>
<li>${icon("shield-check", 28)}<div><h3><a href="${GITHUB}/security/policy">Report a security problem</a></h3><p>Please do this privately, so that others are not at risk before it is fixed.</p></div></li>
</ul>
</section>
<section class="tell" aria-labelledby="tell">
<h2 id="tell">What helps us help you</h2>
<ul>
<li>What you wanted to do, and what happened instead</li>
<li>The exact words of the error, or a picture of the screen</li>
<li>Your version, shown under Settings &gt; About</li>
<li>Where it runs, for example Ubuntu 24.04 or Docker Desktop on a Mac</li>
</ul>
<p>Never send passwords, keys, the file <code>.env</code> or details of your clients.</p>
</section>
</main>`,
});
console.log("3 pages written.");
