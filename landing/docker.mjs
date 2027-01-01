import { DEMO, GITHUB, SITE_CODE, c, code, figure, part, table } from "./kit.mjs";

export default () => ({
  path: "real-estate-crm-docker/",
  search: "real estate crm docker",
  short: "Docker",
  technical: true,
  title: "Real Estate CRM for Docker, with Compose File",
  description: "InvizoCRM runs with one Docker Compose file. What each container does, how much memory it takes, and how to fetch, start, back up and update it.",
  heading: "A real estate CRM in one Docker Compose file",
  teaser: "Each container explained, with its port, its data and its memory.",
  answer:
    "One Compose file starts InvizoCRM with everything it needs: PostgreSQL, a queue, file storage, the app and its worker. All ports are bound to the server itself, so nothing is open to the internet until you put a web server in front.",
  action: ["Get it from GitHub", GITHUB],
  second: ["Try the demo", DEMO],
  small: "Free under the AGPL. Needs Docker 28 or newer with Compose.",
  proof: `<p class="title">Right after the start, on a server with 4 GB</p>
${code(
  "Starting InvizoCRM and the memory of each container",
  `$ docker compose up -d --wait --no-build
$ docker stats --no-stream \\
    --format '{{.Name}} {{.MemUsage}}' | sort

invizocrm-app-1      231.5MiB
invizocrm-db-1       47.59MiB
invizocrm-mail-1     7.066MiB
invizocrm-redis-1    4.871MiB
invizocrm-storage-1  31.97MiB
invizocrm-worker-1   362.4MiB`,
)}`,
  body: [
    part(
      "containers",
      "What the file starts",
      `${table(
        "The containers of InvizoCRM",
        ["Name", "Image", "What it does", "Memory after 600 pages"],
        [
          [c("app"), c("invizocrm:local"), "The CRM, the public pages and the interface for other programs, on port 4700", "640 MiB"],
          [c("worker"), "The same", "Sends messages and reminders, resizes photos, finds matches, reads feeds", "364 MiB"],
          [c("db"), c("postgres:19.0-alpine"), "Holds every record, conversation and setting", "86 MiB"],
          [c("storage"), c("chrislusf/seaweedfs:4.59"), "Holds photos and documents, and speaks the S3 protocol", "32 MiB"],
          [c("redis"), c("valkey/valkey:9.2.2-alpine"), "The queue between app and worker", "5 MiB"],
          [c("mail"), c("axllent/mailpit:v1.35.1"), "Catches outgoing email, so a test reaches nobody", "7 MiB"],
          [c("migrate"), c("invizocrm:local"), "Brings the database up to date, then ends", "None"],
        ],
      )}
<p>The memory was measured after 600 page views with ten visitors at a time. <a href="${SITE_CODE}/tree/main/measure">The script and the full results</a> are on GitHub.</p>`,
    ),
    part(
      "file",
      "The Compose file, piece by piece",
      `<p>This is the app in <a href="${GITHUB}/blob/main/compose.yaml">compose.yaml</a>, without its health check:</p>
${code(
  "Part of compose.yaml",
  `app:
  <<: *app
  command: ["pnpm", "start"]
  ports: ["127.0.0.1:\${APP_PORT:-4700}:4700"]
  depends_on:
    migrate: { condition: service_completed_successfully }
    redis: { condition: service_healthy }
    storage: { condition: service_healthy }
  restart: unless-stopped`,
)}
<ul>
<li>${c("<<: *app")} gives app, worker and migrate the same image and the same settings. You update all three at once.</li>
<li>${c("127.0.0.1")} keeps the port on the server. Your web server reaches it, a stranger does not.</li>
<li>${c("depends_on")} waits until the database has its new tables and the queue and storage answer. With ${c("--wait")}, the command returns only when the app is ready.</li>
<li>Passwords come from ${c(".env")}. If the file is missing, Compose stops and tells you to run ${c("./bin/setup")} first.</li>
<li>The app signs in to PostgreSQL with a user of its own that does not own the tables.</li>
</ul>
<p>The data is in three volumes: ${c("db")}, ${c("redis")} and ${c("storage")}. ${c("docker compose down")} keeps them, ${c("docker compose down -v")} deletes them.</p>`,
    ),
    part(
      "image",
      "Fetch the image or build it",
      `<p>Fetching is quicker and needs less memory. On our test server it was ready after 50 seconds, 24 of them for the image.</p>
${code(
  "Commands with the ready-made image",
  `git clone https://github.com/Invizo/invizocrm.git
cd invizocrm
./bin/setup
docker pull ghcr.io/invizo/invizocrm:main
docker tag ghcr.io/invizo/invizocrm:main invizocrm:local
docker compose up -d --wait --no-build`,
)}
<p>To build it yourself, leave out the three lines with ${c("pull")}, ${c("tag")} and ${c("--no-build")} and run ${c("docker compose up -d --wait")}. That took 76 seconds with 4 GB of memory and four cores. With 3 GB the build failed. On ARM you have to build, because the ready-made image is for x86 only.</p>
<p>The image takes 1.4 GB on the disk. Its only tag is ${c("main")}, which moves with the code. To stay on one state, note the digest that ${c("docker pull")} prints and use that.</p>`,
    ),
    part(
      "address",
      "Give it an address",
      `<p>Point two names to your server, one for the app and one for files. Caddy gets the certificates by itself:</p>
${code(
  "Settings for Caddy",
  `crm.example.com {
  reverse_proxy 127.0.0.1:4700
}
files.example.com {
  reverse_proxy 127.0.0.1:47900
}`,
)}
<p>Then tell InvizoCRM about them in ${c(".env")}, add your mail server and start it again:</p>
${code(
  "Settings in the file .env",
  `APP_URL=https://crm.example.com
STORAGE_PUBLIC_URL=https://files.example.com
SMTP_URL=smtps://user:password@mail.example.com:465
MAIL_FROM="Your agency <crm@example.com>"`,
)}
<p><a href="/docs/put-it-online.html">Put it online</a> has the rest, such as the header your web server has to send.</p>`,
    ),
    part(
      "health",
      "See whether every container does its work",
      `${figure(
        "pages/health",
        "The page Health in InvizoCRM: database, job queue, background work and file storage are each marked as Working",
        "Settings, Health. If a part stands still, the page says what is waiting and what to do.",
      )}
<p>${c("./bin/backup")} saves the database and the files into one folder while the app runs, and ${c("./bin/restore")} puts them into an empty installation. In our run that took 2 and 19 seconds with a small example agency. <a href="/self-hosted-real-estate-crm/#backup">The commands for an update</a> are on the page about servers.</p>`,
    ),
    part(
      "limits",
      "What this setup does not do",
      `<ul>
<li>It is made for one machine. There is no Helm chart and no second app server.</li>
<li>Email goes to the mail catcher until you enter a mail server of your own.</li>
<li>Maps and address lookup stay off until you add a service for them.</li>
<li>It is version 0.1.0, and no agency uses it for daily work yet. Try it with a few records first.</li>
</ul>`,
    ),
  ].join("\n"),
  end: {
    title: "Start it on your machine",
    text: `Have 10 GB of disk space free, since photos and backups need room as well. The <a href="/install/">installation page</a> has the same steps with an explanation for each.`,
  },
  related: ["self-hosted-real-estate-crm/", "real-estate-crm-mcp/"],
});
