# invizocrm.com

The website of [InvizoCRM](https://github.com/Invizo/invizocrm). Plain files in `public/`. Only one page has a script, the BLM checker, and the `Caddyfile` allows scripts nowhere else. That page may not send anything.

The home page is `public/index.html`, written by hand. Its header, footer and WhatsApp button are used on all other pages. Features, installation and contact are written in `make-pages.mjs`, the documentation in `docs/*.md`. After a change, run `pnpm install && pnpm run pages` on a Mac and commit everything it writes.

Each file in `landing/` is one page that answers one question, such as which server the CRM needs. `make-landing.mjs` writes them and stops when two pages are about the same search, a title is too long, or a link to the demo or GitHub is missing. What we say about other products and formats is kept in `landing/rivals.mjs` with its source and the day we read it. Read the source again before you change a date. The build warns after 90 days.

`dates.json` holds the day on which the content of each page last changed. The build keeps it up to date and writes the days into the sitemap, so commit it too. A change of the header, footer or styles does not count.

`public/llms.txt` is a short guide for AI assistants. `llms.mjs` builds it from the titles, descriptions and the questions on the home page, so change those, not the file. Only the note on AppCycle, the earlier product with the same name, is written in `llms.mjs`.

The BLM checker is in `public/feeds/rightmove-blm/`, its tests run with `pnpm test`. The numbers on server size come from `measure/`: start the workflow Measure on GitHub, or run `measure/measure.sh image 4` on an empty machine, and keep the result in `measure/results/`.

To look at it: `python3 -m http.server 4802 --directory public`, then open http://localhost:4802.

To run it: `docker build -t invizocrm-site . && docker run -p 8080:80 invizocrm-site`. It needs a proxy with HTTPS in front.

A merge into `main` puts the site online by itself: GitHub tells Coolify, which builds the image and replaces the old one.

The icons are from [Lucide](https://lucide.dev) under the ISC licence, see `icons/LICENSE.txt`. The WhatsApp mark belongs to its owner and only links to a chat.

The pictures are taken from the running product with the example agency. All names and homes in them are invented. The fonts Inter and
Bricolage Grotesque are under the SIL Open Font License, see `public/fonts/`.

Keep the statements about features and limits in step with the
[release notes](https://github.com/Invizo/invizocrm/blob/main/CHANGELOG.md).
