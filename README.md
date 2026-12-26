# invizocrm.com

The website of [InvizoCRM](https://github.com/Invizo/invizocrm). Plain files in `public/`, without scripts.

The home page is `public/index.html`, written by hand. Its header, footer and WhatsApp button are used on all other pages. Features, installation and contact are written in `make-pages.mjs`, the documentation in `docs/*.md`. After a change, run `pnpm install && pnpm run pages` on a Mac and commit everything it writes.

To look at it: `python3 -m http.server 4802 --directory public`, then open http://localhost:4802.

To run it: `docker build -t invizocrm-site . && docker run -p 8080:80 invizocrm-site`. It needs a proxy with HTTPS in front.

The icons are from [Lucide](https://lucide.dev) under the ISC licence, see `icons/LICENSE.txt`. The WhatsApp mark belongs to its owner and only links to a chat.

The pictures are taken from the running product with the example agency. All names and homes in them are invented. The fonts Inter and
Bricolage Grotesque are under the SIL Open Font License, see `public/fonts/`.

Keep the statements about features and limits in step with the
[release notes](https://github.com/Invizo/invizocrm/blob/main/CHANGELOG.md).
