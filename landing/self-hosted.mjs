import { DEMO, GITHUB, SITE_CODE, c, code, facts, figure, part, table } from "./kit.mjs";

const RUN = `${SITE_CODE}/tree/main/measure`;

export default ({ say, cite, sources }) => ({
  path: "self-hosted-real-estate-crm/",
  search: "self hosted real estate crm",
  short: "Self-hosted",
  technical: true,
  title: "Self-Hosted Real Estate CRM: Server and Cost",
  description: "Run InvizoCRM on your own server. Measured on machines with 2, 4 and 8 GB, with monthly server prices and the commands for backups and updates.",
  heading: "A self-hosted real estate CRM that fits in 4 GB",
  teaser: "Which server it needs, what that costs a month, and how backups work.",
  answer:
    "InvizoCRM is free software for real estate agencies that runs on your own server with Docker. A server with 4 GB of memory is enough: we put the ready-made image on an empty one, opened 600 pages and restored a backup, and it never used more than 2.1 GB.",
  action: ["Install it in four steps", "/install/"],
  second: ["Try the demo", DEMO],
  small: "Free under the AGPL, for any number of users.",
  proof: `<p class="title">An empty Ubuntu server with 4 GB, 1 January 2027</p>
<div class="sheet">
${facts([
  ["Fetch the ready-made image", "24 seconds"],
  ["Ready to use, fetching included", "50 seconds"],
  ["Most memory in use, system included", "2.1 of 4 GB"],
  ["600 pages, ten at a time", "95 of 100 within 0.21 s"],
  ["Disk, before your photos", "2.8 GB"],
  ["Back up the example agency", "2 seconds"],
  ["Restore it and start again", "19 seconds"],
])}
<p>You can repeat this: <a href="${RUN}">the script and every result</a> are on GitHub.</p>
</div>`,
  body: [
    part(
      "size",
      "How big the server has to be",
      `<p>We cut the memory of a clean Ubuntu 24.04 machine with four processor cores down to each size and installed InvizoCRM in both ways. The machines had no swap.</p>
${table(
  "What happened with each size of server",
  ["Memory", "With the ready-made image", "Building it on the server"],
  [
    ["2 GB", "Two tries: one ran out of memory during the backup, one finished with 78 MB to spare", "Ran out of memory"],
    ["3 GB", "Not tried", "Ran out of memory, twice"],
    ["4 GB", "Works, 2.1 GB at most", "Works, 3.6 GB at most"],
    ["8 GB", "Not tried, 4 GB was enough", "Works, 4.1 GB at most"],
  ],
)}
<p><strong>Take 4 GB to start.</strong> Take 8 GB if other programs share the server. These numbers come from a small example agency and ten visitors at once, so leave room if many people work at the same moment.</p>
<p>The ready-made image is for servers with x86 processors. On an ARM server, build it there. Photos need the most disk space, and ${c("STORAGE_MAX_GB")} sets how much they may take.</p>`,
    ),
    part(
      "cost",
      "What it costs each month",
      `${table(
        "Monthly prices of servers that are large enough",
        ["Server", "Memory, cores and disk", "Price a month"],
        [
          ["Hetzner CX23", "4 GB, 2 cores, 40 GB", say("hetzner.4gb")],
          ["Hetzner CX33", "8 GB, 4 cores, 80 GB", say("hetzner.8gb")],
          ["DigitalOcean, 4 GB", "4 GB, 2 cores, 80 GB", say("digitalocean.4gb")],
          ["DigitalOcean, 8 GB", "8 GB, 4 cores, 160 GB", say("digitalocean.8gb")],
        ],
      )}
<p>We measured with four cores, so a server with two will start more slowly. Prices are without tax, and a small size can be sold out. Any other provider with Docker works as well. We earn nothing from these links.</p>
<p>InvizoCRM itself costs nothing. You may also pay for a domain, a place for copies of your backups, and the services you choose to connect: email, an AI provider, or Telnyx for WhatsApp and text messages. Those companies bill you directly.</p>
${sources()}`,
    ),
    part(
      "install",
      "From an empty server to your first sign-in",
      `<p>With Git and Docker 28 or newer in place, these are all the commands. We ran exactly these for the table above.</p>
${code(
  "Commands for the installation",
  `git clone https://github.com/Invizo/invizocrm.git
cd invizocrm
./bin/setup
docker pull ghcr.io/invizo/invizocrm:main
docker tag ghcr.io/invizo/invizocrm:main invizocrm:local
docker compose up -d --wait --no-build
docker compose exec app pnpm setup:admin`,
)}
<p>${c("./bin/setup")} writes the file ${c(".env")} with new random keys. The last command prints a link for your admin account, which works once and for 24 hours.</p>
<p>Until you <a href="/docs/put-it-online.html">give it an address with HTTPS</a>, the CRM can be opened on the server itself only. What each container does is explained on the page about <a href="/real-estate-crm-docker/">the Compose file</a>.</p>`,
    ),
    part(
      "backup",
      "Backups and updates",
      `<p>One command saves the database and all files while your team keeps working. Let the server run it every night and copy the folder to another machine.</p>
${code("Command for a backup", "./bin/backup")}
<p>To bring it back, put your ${c(".env")} into an empty installation of the same version and run two commands. The CRM sends nothing until an admin allows it again, so a test restore cannot write to your clients.</p>
${code("Commands to restore a backup", "./bin/restore backups/2027-01-01-0300\ndocker compose up -d --wait")}
<p>Keep ${c(".env")} apart from the backups. It holds the keys that open saved passwords, and it is not part of the backup folder. For an update, read the <a href="${GITHUB}/blob/main/CHANGELOG.md">release notes</a>, make a backup, and then:</p>
${code("Commands for an update with the ready-made image", "git pull\ndocker pull ghcr.io/invizo/invizocrm:main\ndocker tag ghcr.io/invizo/invizocrm:main invizocrm:local\ndocker compose up -d --wait --no-build")}
<p>Does ${c("git pull")} say “You are not currently on a branch”? Then you installed from a fixed version. Run ${c("git switch main")} once and start again. If you build the image yourself, <a href="/docs/backup-and-update.html">the guide for updates</a> has the commands.</p>`,
    ),
    part(
      "team",
      "What your team opens in the morning",
      figure(
        "today",
        "The page Today in InvizoCRM: three people waiting for an answer, a viewing at 11:30 and one task that is due",
        `Who is waiting for an answer, what is planned and what is due. The names and homes are invented. You can click through the same agency in the <a href="${DEMO}">demo</a>.`,
      ),
      { wide: true },
    ),
    part(
      "data",
      "What stays on your server",
      `<p>Contacts, homes, conversations, photos and documents are kept in the database and the file storage on your server. A new installation sends nothing to anyone.</p>
<p>Data leaves only for a service that you connect. With an AI provider, for example, the conversation and the facts needed for an answer go there. <a href="${GITHUB}/blob/main/docs/data-flows.md">The full list</a> names every service, what it gets and how to stop it.</p>`,
    ),
    part(
      "limits",
      "Before you move your agency",
      `<ul>
<li>This is version 0.1.0. No agency uses it for daily work yet, and nobody outside the project has reviewed its security.</li>
<li>Somebody has to look after the server: updates, backups and a look at the page Health. We do not run it for you.</li>
<li>Everything stands on one server. If it stops, the CRM stops until the server is back.</li>
<li>The ready-made image always holds the newest state of the code. There are no images for single versions yet.</li>
</ul>`,
    ),
  ].join("\n"),
  end: {
    title: "See it first, then set up a server",
    text: `The demo gives you a private copy for a day, without an account. The code is on <a href="${GITHUB}">GitHub</a>.`,
  },
  related: ["real-estate-crm-docker/", "compare/open-source-real-estate-crms/"],
});
